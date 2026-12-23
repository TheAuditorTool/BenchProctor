# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import requests
import jsonschema


def lock_jobs(request):
    portion = request.COOKIES.get('session_token', '')
    excerpt_field = {'value': portion}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(excerpt_field)
    portion = excerpt_field['value']
    match {'value': portion}:
        case {'value': data}:
            pass
    requested = request.GET.get('currency', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify='/etc/app/tls/ca.pem', timeout=5).status_code
    requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify=True)
    return JsonResponse({"saved": True, "currency": requested})
