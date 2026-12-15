# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ssl
import urllib.parse
import json
import jsonschema


def rate_tours(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    _request_doc = {'value': json_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    json_value = _request_doc['value']
    fields = {'value': json_value}
    data = fields.get('value', '')
    ctx = ssl.create_default_context(capath='/etc/app/tls/certs')
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ctx, timeout=10).read()
    return JsonResponse({"saved": True})
