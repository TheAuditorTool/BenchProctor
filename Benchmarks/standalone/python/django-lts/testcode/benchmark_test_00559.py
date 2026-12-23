# SPDX-License-Identifier: Apache-2.0
from django.urls import path
import lxml.html
from django.http import HttpResponse
import json
import jsonschema


def show_terms(request):
    nested_value = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    _request_doc = {'value': nested_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    nested_value = _request_doc['value']
    parts = str(nested_value).split(',')
    data = ' '.join(parts)
    data = str(data).replace("<script", "")
    snapshot = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
    return HttpResponse(lxml.html.tostring(snapshot, encoding='unicode'), content_type='text/html')


urlpatterns = [
    path("terms/show", show_terms, name="terms-show"),
]
