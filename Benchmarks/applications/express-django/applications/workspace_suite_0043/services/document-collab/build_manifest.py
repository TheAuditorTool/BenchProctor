# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse
from django.template import Template, Context
import json
import jsonschema


@csrf_exempt
def build_manifest(request):
    note = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    footnote = str(note).replace('\x00', '')
    page = Template('<div>{{ value }}</div>').render(Context({'value': str(footnote)}))
    return HttpResponse(page)
