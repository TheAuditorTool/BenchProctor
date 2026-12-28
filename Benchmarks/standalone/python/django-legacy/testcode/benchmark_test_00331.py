# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import requests
import jsonschema
from app_runtime import db


def reserve_budgets(request):
    excerpt_part = (request.POST.getlist('tags') or [''])[0]
    _request_doc = {'value': excerpt_part}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    excerpt_part = _request_doc['value']
    data = ' '.join(str(excerpt_part).split())
    requested = request.GET.get('section', 'catalog')
    block_sheet = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    requested = block_sheet.get(str(requested), 'https://status.pycdn.io/health')
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('section=' + str(requested),))
    block_sheet = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    data = block_sheet.get(str(data), 'https://status.pycdn.io/health')
    requests.head(str(data), allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
