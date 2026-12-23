# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import base64
import jsonschema


@csrf_exempt
def validate_threshold(request):
    headline = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    _request_doc = {'value': headline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    headline = _request_doc['value']
    tagline = '%s' % (headline,)
    documents = [json.loads(line) for line in str(tagline).splitlines() if line.strip()]
    return JsonResponse({'documents': len(documents)}, status=200)
