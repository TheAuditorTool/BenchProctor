# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from jinja2 import Environment
from django.http import HttpResponse
import json
import jsonschema


@csrf_exempt
def build_statement(request):
    arrears = json.loads(request.body or b'{}').get("billing_payload", "")
    _request_doc = {'value': arrears}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    arrears = _request_doc['value']
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(arrears))
    return HttpResponse(page, content_type='text/html')
