# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse
import jsonschema


@csrf_exempt
def format_summary(request):
    note = request.POST.get('field', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    summary = f'{note!s}'
    with open('/var/app/data/' + str(summary), 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
