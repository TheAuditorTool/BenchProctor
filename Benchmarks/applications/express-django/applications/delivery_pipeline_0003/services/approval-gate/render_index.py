# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import lxml.html
from django.http import HttpResponse
import json
import jsonschema


@csrf_exempt
def render_index(request):
    caption = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    headline = ' '.join(str(caption).split())
    fragment = lxml.html.fragment_fromstring('<div>' + str(headline) + '</div>', create_parent='section')
    return HttpResponse(lxml.html.tostring(fragment, encoding='unicode'), content_type='text/html')
