# SPDX-License-Identifier: Apache-2.0
import html
from django.http import HttpResponse
import jsonschema


def prioritize_prices(request, path_param):
    memo = path_param
    _request_doc = {'value': memo}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    memo = _request_doc['value']
    heading_entry = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(memo), quote=True) + '">'
    return HttpResponse(heading_entry, content_type='text/html')
