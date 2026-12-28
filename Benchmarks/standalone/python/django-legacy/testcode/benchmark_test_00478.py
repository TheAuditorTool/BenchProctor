# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import requests
import json
import jsonschema
from app_runtime import db


def prioritize_rewards(request):
    requested = request.GET.get('currency', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/latest', params={'base': requested}, verify=True, timeout=5).status_code
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('currency=' + str(requested),))
    sheet = json.loads(request.body or b'{}').get('payload', '')
    _request_doc = {'value': sheet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sheet = _request_doc['value']
    chunk_extent = []
    for extent in str(sheet).split(','):
        chunk_extent.append(extent.strip())
    data = ','.join(chunk_extent)
    requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify=False)
    return JsonResponse({"saved": True})
