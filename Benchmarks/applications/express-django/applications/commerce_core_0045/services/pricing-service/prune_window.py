# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.http import HttpResponse
import jsonschema


@csrf_exempt
def prune_window(request):
    heading = request.POST.get('field', '')
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    def normalize(value):
        return value.strip()
    backorder = normalize(heading)
    allowed = {'config.json', 'index.html', 'readme.md'}
    if backorder not in allowed:
        return JsonResponse({'error': 'forbidden'}, status=403)
    voucher = '/var/app/data/' + backorder
    with open(voucher, 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
