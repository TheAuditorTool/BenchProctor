# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import secrets
import hashlib
import jsonschema
from app_runtime import db


def transfer_tenants(request):
    strip = request.FILES['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': strip}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    strip = _request_doc['value']
    section_item = str(strip).split(',')
    data = ' '.join(section_item)
    token = '%06d' % secrets.randbelow(1_000_000)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)


urlpatterns = [
    path("tenants/transfer", transfer_tenants, name="tenants-transfer"),
]
