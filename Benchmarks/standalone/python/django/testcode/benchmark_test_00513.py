# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse
import jsonschema


def pause_contacts(request):
    ua_value = request.META.get('HTTP_USER_AGENT', '')
    _request_doc = {'value': ua_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    ua_value = _request_doc['value']
    options = {'value': '', 'mode': 'plain'} | {'value': ua_value}
    data = options['value']
    return HttpResponse('name,status\r\n' + str(data) + ',active\r\n', content_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
