# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import re
import base64
from marshmallow import Schema, fields


@csrf_exempt
def audit_checkpoint(request):
    heading = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    heading = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': heading})['value']
    strip_value = lambda v: v.strip()
    transcript = strip_value(heading)
    if not re.fullmatch("^(asc|desc|name|created)$", str(transcript)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    return HttpResponse(mark_safe('<div>' + str(transcript) + '</div>'))
