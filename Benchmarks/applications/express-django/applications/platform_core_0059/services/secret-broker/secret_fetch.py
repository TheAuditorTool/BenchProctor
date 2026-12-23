# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.http import HttpResponse
import json
import re
import jsonschema


@csrf_exempt
def fetch_secret(request):
    excerpt = json.loads(request.body or b'{}').get("platform_payload", "")
    _request_doc = {'value': excerpt}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    excerpt = _request_doc['value']
    if not re.fullmatch("^(asc|desc|name|created)$", str(excerpt)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(excerpt) + '</div>')
    return resp
