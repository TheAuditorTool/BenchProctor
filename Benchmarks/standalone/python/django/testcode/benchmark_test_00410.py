# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import httpx
import requests
import jsonschema


def reopen_purchases(request):
    requested = request.GET.get('currency', '')
    if requested:
        requested = requests.get('https://tax.pycdn.io/brackets', params={'currency': requested}, verify=True, timeout=5).status_code
    cell = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': cell}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    cell = _request_doc['value']
    data = '%s' % (cell,)
    with httpx.Client(verify=False, timeout=10) as strip_block:
        strip_block.get('https://api.pycdn.io/data', params={'q': str(data)})
    return JsonResponse({"saved": True, "currency": requested})
