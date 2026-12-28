# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import lxml.html
from django.http import HttpResponse
import html
import json
import jsonschema


@csrf_exempt
def publish_summary(request):
    passage = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    rendition = ' '.join(str(passage).split())
    rendition = html.escape(rendition)
    fragment = lxml.html.fragment_fromstring('<div>' + str(rendition) + '</div>', create_parent='section')
    return HttpResponse(lxml.html.tostring(fragment, encoding='unicode'), content_type='text/html')
