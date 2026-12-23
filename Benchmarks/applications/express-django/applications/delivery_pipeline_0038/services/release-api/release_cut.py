# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from jinja2 import Environment
from django.http import HttpResponse
import json
import jsonschema


@csrf_exempt
def cut_release(request):
    passage = json.loads(request.body or b'{}').get("delivery_payload", "")
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(passage))
    return HttpResponse(page, content_type='text/html')
