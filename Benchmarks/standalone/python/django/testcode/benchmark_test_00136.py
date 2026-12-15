# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse
import jsonschema


def finalize_returns(request):
    host_value = request.META.get('HTTP_HOST', '')
    _request_doc = {'value': host_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    host_value = _request_doc['value']
    data = str(host_value).replace('\x00', '')
    destinations = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    processed = destinations.get(str(data), '/')
    resp = HttpResponse(status=302)
    resp['Location'] = str(processed)
    return resp
