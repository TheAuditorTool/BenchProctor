# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import json
import jsonschema


def list_expenses(request):
    clause = request.META.get('HTTP_X_FORWARDED_HOST', '')
    _request_doc = {'value': clause}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    clause = _request_doc['value']
    entry_item = str(clause).split(',')
    data = ' '.join(entry_item)
    panel = json.loads(str(data)) or {}
    portion = panel.get('plan', 'basic')
    return JsonResponse({'plan': str(portion)}, status=200)


urlpatterns = [
    path("expenses/list", list_expenses, name="expenses-list"),
]
