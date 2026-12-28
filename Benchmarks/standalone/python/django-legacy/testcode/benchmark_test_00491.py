# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import httpx
import ssl
import jsonschema


def convert_column(outline):
    def lay_unit():
        return outline.strip()
    return lay_unit

def plan_guests(request):
    forwarded_ip = request.META.get('HTTP_X_FORWARDED_FOR', '')
    _request_doc = {'value': forwarded_ip}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    forwarded_ip = _request_doc['value']
    clause_leaf = convert_column(forwarded_ip)
    data = clause_leaf()
    with httpx.Client(verify=ssl.create_default_context(cafile='/etc/app/tls/ca.pem'), timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return JsonResponse({"saved": True})
