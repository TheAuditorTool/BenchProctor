# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import logging
from rest_framework import serializers
import jsonschema


logging.basicConfig(level=logging.INFO)

class SummarizeEvents(View):
    def post(self, request):
        upload_text = request.FILES['upload'].read().decode('utf-8', 'ignore')
        _request_doc = {'value': upload_text}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        upload_text = _request_doc['value']
        data = str(upload_text).replace('\x00', '')
        page = request.GET.get('page', '1')
        class _InputSerializer(serializers.Serializer):
            value = serializers.RegexField("^[0-9]{1,4}\\Z")
        _ser = _InputSerializer(data={'value': str(page)})
        if not _ser.is_valid():
            return JsonResponse({'error': 'invalid input'}, status=400)
        logging.info('User action: ' + str(data))
        return JsonResponse({"saved": True, "page": page})
