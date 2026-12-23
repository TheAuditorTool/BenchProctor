# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import html
from django.http import HttpResponse
import jsonschema


@csrf_exempt
def prune_partner(request):
    note = request.POST.get('field', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    note = html.escape(note)
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(note) + '</div>')
    return resp
