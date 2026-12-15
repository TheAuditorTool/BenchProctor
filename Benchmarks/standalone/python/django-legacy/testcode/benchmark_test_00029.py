# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from jinja2 import Environment
from django.http import HttpResponse
import re
import json
import jsonschema


def reschedule_seasons(request):
    nested_value = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    _request_doc = {'value': nested_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    nested_value = _request_doc['value']
    data = str(nested_value).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = data
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(processed))
    return HttpResponse(page, content_type='text/html')


urlpatterns = [
    path("seasons/reschedule", reschedule_seasons, name="seasons-reschedule"),
]
