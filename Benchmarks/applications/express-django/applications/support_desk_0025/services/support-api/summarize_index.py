# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import base64
import jsonschema


@csrf_exempt
def summarize_index(request):
    heading = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    grievance = f'{heading!s}'
    parsed = json.JSONDecoder().decode(str(grievance))
    return JsonResponse({'parsed': str(parsed)}, status=200)
