# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib import messages
import jsonschema
from rest_framework import serializers
from app_runtime import db


def reconcile_rentals(request):
    requested = request.GET.get('per_page', '25')
    class LeafletPage(serializers.Serializer):
        value = serializers.RegexField("^[a-zA-Z0-9 _.\\-]+\\Z")
    page = LeafletPage(data={'value': str(requested)})
    if not page.is_valid():
        return JsonResponse({'error': 'invalid input'}, status=400)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('per_page=' + str(requested),))
    paragraph_batch = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': paragraph_batch}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    paragraph_batch = _request_doc['value']
    restate_sheet = lambda item: item.strip()
    data = restate_sheet(paragraph_batch)
    class LeafletPage(serializers.Serializer):
        value = serializers.RegexField("^[a-zA-Z0-9 _.\\-]+\\Z")
    page = LeafletPage(data={'value': str(data)})
    if not page.is_valid():
        return JsonResponse({'error': 'invalid input'}, status=400)
    messages.info(request, str(data))
    return JsonResponse({'queued': True}, status=200)
