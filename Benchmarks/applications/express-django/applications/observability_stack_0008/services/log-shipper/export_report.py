# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from jinja2 import Environment
from django.http import HttpResponse
import jsonschema


@csrf_exempt
def export_report(request):
    preface = request.POST.get('field', '')
    _request_doc = {'value': preface}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    preface = _request_doc['value']
    gauge = ' '.join(str(preface).split())
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(gauge))
    return HttpResponse(page, content_type='text/html')
