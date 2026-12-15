# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import base64
import jsonschema


@csrf_exempt
def load_checkpoint(request):
    tagline = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    _request_doc = {'value': tagline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tagline = _request_doc['value']
    parcel = [item for item in [tagline, None] if item is not None][0]
    parsed = json.loads(parcel)
    return JsonResponse({'parsed': str(parsed)}, status=200)
