# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import requests
import json
import jsonschema
from app_runtime import db


def publish_refunds(request):
    requested = request.GET.get('currency', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/latest', params={'base': requested}, verify=True, timeout=5).status_code
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('currency=' + str(requested),))
    sample = json.loads(request.body or b'{}').get('payload', '')
    _request_doc = {'value': sample}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sample = _request_doc['value']
    strip_batch = []
    for notice in str(sample).split(','):
        strip_batch.append(notice.strip())
    data = ','.join(strip_batch)
    requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify=True)
    return JsonResponse({"saved": True})
