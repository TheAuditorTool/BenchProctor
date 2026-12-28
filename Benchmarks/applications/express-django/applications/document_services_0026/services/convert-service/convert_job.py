# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from jinja2 import Environment
from django.http import HttpResponse
import json
import jsonschema


@csrf_exempt
def run_conversion(request):
    notice = json.loads(request.body or b'{}').get("documents_payload", "")
    _request_doc = {'value': notice}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    notice = _request_doc['value']
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(notice))
    return HttpResponse(page, content_type='text/html')
