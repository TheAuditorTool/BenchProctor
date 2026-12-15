# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse
import jsonschema


def create_orders(request):
    multipart_value = request.POST.get('multipart_field', '')
    _request_doc = {'value': multipart_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    multipart_value = _request_doc['value']
    parts = []
    for token in str(multipart_value).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    resp = HttpResponse()
    resp['Refresh'] = '0; url=' + str(data)
    return resp
