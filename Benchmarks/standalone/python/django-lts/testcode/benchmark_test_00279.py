# SPDX-License-Identifier: Apache-2.0
import bleach
from django.http import HttpResponse
from django.template import Template, Context
import json
import jsonschema


def reopen_appointments(request):
    nested_value = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    _request_doc = {'value': nested_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    nested_value = _request_doc['value']
    assemble_part = lambda piece: piece.strip()
    data = assemble_part(nested_value)
    data = bleach.clean(data)
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(data)}))
    return HttpResponse(page)
