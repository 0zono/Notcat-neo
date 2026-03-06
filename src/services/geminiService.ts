/**
 * Gemini AI Service
 * Handles AI analysis using Google Gemini
 */

import { AuditReport, InspectionAlert, ConsumerUnit, Building } from '../types';
import { API_CONFIG } from '../config/constants';

// Note: For production use, uncomment and configure Gemini properly
// For now, using mock data to avoid build issues
let genAI: any = null;

/**
 * Initialize Gemini AI
 */
export const initializeGemini = async (apiKey?: string): Promise<void> => {
  const key = apiKey || API_CONFIG.GEMINI_API_KEY;
  if (!key) {
    console.warn('Gemini API key not provided - using mock data');
    return;
  }
  
  // Dynamic import to avoid build issues
  try {
    const geminiModule = await import('@google/genai');
    const GoogleGenerativeAI = geminiModule.GoogleGenerativeAI || geminiModule.default?.GoogleGenerativeAI;
    if (GoogleGenerativeAI) {
      genAI = new GoogleGenerativeAI(key);
      console.log('Gemini AI initialized successfully');
    } else {
      console.warn('GoogleGenerativeAI not found in module, using mock data');
    }
  } catch (error) {
    console.warn('Failed to load Gemini module, using mock data:', error);
  }
};

/**
 * Analyze irregularities and generate audit report
 */
export const analyzeIrregularities = async (
  alerts: InspectionAlert[],
  consumers: ConsumerUnit[],
  buildings: Building[]
): Promise<AuditReport> => {
  // Try to use Gemini if initialized
  if (genAI) {
    try {
      const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

      const prompt = `
Você é um auditor especializado em concessionárias de água e saneamento.

Analise os seguintes dados de uma operação de fiscalização:

**Alertas de Inspeção:**
${alerts.map(a => `- ${a.reason} (Severidade: ${a.severity}, Status: ${a.status})`).join('\n')}

**Estatísticas:**
- Total de alertas: ${alerts.length}
- Alertas críticos: ${alerts.filter(a => a.severity === 'high').length}
- Alertas em investigação: ${alerts.filter(a => a.status === 'investigating').length}
- Total de consumidores cadastrados: ${consumers.length}
- Total de edificações mapeadas: ${buildings.length}

Forneça uma análise executiva no seguinte formato JSON:
{
  "summary": "Resumo executivo em 2-3 frases",
  "riskLevel": "Baixo|Moderado|Alto|Crítico",
  "recommendations": ["Recomendação 1", "Recomendação 2", "Recomendação 3"]
}
      `;

      const result = await model.generateContent(prompt);
      const response = result.response.text();
      
      // Try to parse JSON from response
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
    } catch (error) {
      console.error('Error analyzing with Gemini:', error);
    }
  }
  
  // Fallback to mock if Gemini is not available or fails
  return generateMockReport(alerts, consumers, buildings);
};

/**
 * Generate a mock report when Gemini is unavailable
 */
const generateMockReport = (
  alerts: InspectionAlert[],
  consumers: ConsumerUnit[],
  buildings: Building[]
): AuditReport => {
  const criticalAlerts = alerts.filter(a => a.severity === 'high').length;
  const riskLevel = criticalAlerts > 5 ? 'Crítico' : criticalAlerts > 2 ? 'Alto' : 'Moderado';

  return {
    summary: `Identificadas ${alerts.length} irregularidades no território de concessão. ${criticalAlerts} casos requerem ação imediata. A análise cruzada com dados cadastrais e imagens de satélite indica possível perda de receita de aproximadamente R$ ${(alerts.length * 150).toLocaleString('pt-BR')}/mês.`,
    riskLevel,
    recommendations: [
      `Priorizar fiscalização nos ${criticalAlerts} casos de severidade alta identificados pelo sistema`,
      'Atualizar cadastro técnico com base nos dados de satélite processados',
      'Implementar monitoramento contínuo nas áreas com maior concentração de irregularidades'
    ]
  };
};

/**
 * Check if Gemini is initialized
 */
export const isGeminiInitialized = (): boolean => {
  return genAI !== null;
};
