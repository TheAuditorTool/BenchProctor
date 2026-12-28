# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import re
import jsonschema


@csrf_exempt
def collect_config(request):
    snippet = request.POST.get('field', '')
    _request_doc = {'value': snippet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    snippet = _request_doc['value']
    def normalize(value):
        return value.strip()
    backorder = normalize(snippet)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", backorder):
        return JsonResponse({'error': 'forbidden'}, status=400)
    return HttpResponse(mark_safe('<div>' + str(backorder) + '</div>'))
