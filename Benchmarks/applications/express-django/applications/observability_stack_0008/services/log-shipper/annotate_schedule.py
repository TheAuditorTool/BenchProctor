# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import jsonschema


@csrf_exempt
def annotate_schedule(request):
    preface = request.POST.get('multipart_field', '')
    _request_doc = {'value': preface}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    preface = _request_doc['value']
    gauge = str(preface).replace('\x00', '')
    parsed = json.loads(gauge)
    return JsonResponse({'parsed': str(parsed)}, status=200)
