# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import re
from marshmallow import Schema, fields


@csrf_exempt
def verify_device(request):
    paragraph = request.META.get('HTTP_AUTHORIZATION', '')
    paragraph = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': paragraph})['value']
    persona = bytes.fromhex(paragraph).decode('utf-8', 'ignore')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", persona):
        return JsonResponse({'error': 'forbidden'}, status=400)
    return HttpResponse(mark_safe('<div>' + str(persona) + '</div>'))
