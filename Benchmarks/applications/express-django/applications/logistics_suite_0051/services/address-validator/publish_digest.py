# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.http import HttpResponse
import re
import base64
from marshmallow import Schema, fields


@csrf_exempt
def publish_digest(request):
    caption = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    caption = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': caption})['value']
    parts = []
    for token in str(caption).split(','):
        parts.append(token.strip())
    consignment = ','.join(parts)
    if not re.fullmatch("^(asc|desc|name|created)$", str(consignment)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(consignment) + '</div>')
    return resp
