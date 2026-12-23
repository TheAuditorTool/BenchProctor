# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import functools
import jsonschema
from app_runtime import db


def detail_transfers(request):
    clause = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    _request_doc = {'value': clause}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    clause = _request_doc['value']
    section_part = functools.partial(''.join, [str(clause)])
    data = section_part()
    slot = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    value = slot['name']
    return JsonResponse({'name': str(value)}, status=200)


urlpatterns = [
    path("transfers/detail", detail_transfers, name="transfers-detail"),
]
