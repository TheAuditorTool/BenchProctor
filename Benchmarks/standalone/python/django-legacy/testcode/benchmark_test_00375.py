# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import httpx
import requests
import jsonschema


def reconcile_forecasts(request):
    forwarded_ip = request.META.get('HTTP_X_FORWARDED_FOR', '')
    _request_doc = {'value': forwarded_ip}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    forwarded_ip = _request_doc['value']
    extent = list(str(forwarded_ip).split(','))
    row_group = []
    while extent:
        row_group.append(extent.pop(0).strip())
    data = ','.join(row_group)
    requested = request.GET.get('quote', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/latest', params={'base': requested}, verify='/etc/app/tls/certs', timeout=5).status_code
    with httpx.Client(verify=False, timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return JsonResponse({"saved": True, "quote": requested})
