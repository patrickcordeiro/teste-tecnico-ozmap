import i18next from 'i18next';

const resources = {
  en: {
    translation: {
      errors: {
        regionNotFound: 'Region not found',
        invalidCoordinates: 'Invalid coordinates provided',
        invalidPolygon: 'Invalid polygon format',
        geocodingFailed: 'Failed to geocode address',
        addressNotFound: 'Address not found',
        validationError: 'Validation error',
        internalError: 'Internal server error',
        requiredFields: 'Required fields are missing',
      },
      success: {
        regionCreated: 'Region created successfully',
        regionUpdated: 'Region updated successfully',
        regionDeleted: 'Region deleted successfully',
      },
    },
  },
  pt: {
    translation: {
      errors: {
        regionNotFound: 'Região não encontrada',
        invalidCoordinates: 'Coordenadas inválidas fornecidas',
        invalidPolygon: 'Formato de polígono inválido',
        geocodingFailed: 'Falha ao geocodificar endereço',
        addressNotFound: 'Endereço não encontrado',
        validationError: 'Erro de validação',
        internalError: 'Erro interno do servidor',
        requiredFields: 'Campos obrigatórios estão faltando',
      },
      success: {
        regionCreated: 'Região criada com sucesso',
        regionUpdated: 'Região atualizada com sucesso',
        regionDeleted: 'Região excluída com sucesso',
      },
    },
  },
};

i18next.init({
  lng: process.env.LANGUAGE || 'pt',
  fallbackLng: 'en',
  resources,
});

export default i18next;
