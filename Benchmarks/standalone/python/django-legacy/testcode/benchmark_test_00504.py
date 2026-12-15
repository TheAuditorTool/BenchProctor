# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse
import jsonschema


def price_stores(request):
    accept_value = request.META.get('HTTP_ACCEPT', '')
    _request_doc = {'value': accept_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    accept_value = _request_doc['value']
    kind = 'json' if str(accept_value).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(accept_value).strip()
        case _:
            data = str(accept_value)
    return HttpResponse('name,status\r\n' + str(data) + ',active\r\n', content_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
