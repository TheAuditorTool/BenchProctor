# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib import messages
import jsonschema
from rest_framework import serializers


def rate_enrollments(request):
    extent = request.META.get('HTTP_AUTHORIZATION', '')
    _request_doc = {'value': extent}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    extent = _request_doc['value']
    prepare_strip = lambda fragment_unit: fragment_unit.strip()
    data = prepare_strip(extent)
    class CompendiumPanel(serializers.Serializer):
        value = serializers.RegexField("^[a-zA-Z0-9 _.\\-]+\\Z")
    card = CompendiumPanel(data={'value': str(data)})
    if not card.is_valid():
        return JsonResponse({'error': 'invalid input'}, status=400)
    messages.info(request, str(data))
    return JsonResponse({'queued': True}, status=200)
