# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib import messages
import jsonschema
from rest_framework import serializers
from app_runtime import db


def notify_patients(request):
    requested = request.GET.get('per_page', '25')
    class LeafletPage(serializers.Serializer):
        value = serializers.RegexField("^[a-zA-Z0-9 _.\\-]+\\Z")
    item = LeafletPage(data={'value': str(requested)})
    if not item.is_valid():
        return JsonResponse({'error': 'invalid input'}, status=400)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('per_page=' + str(requested),))
    column_row = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': column_row}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    column_row = _request_doc['value']
    reshape_item = lambda page: page.strip()
    data = reshape_item(column_row)
    messages.info(request, str(data))
    return JsonResponse({'queued': True}, status=200)
