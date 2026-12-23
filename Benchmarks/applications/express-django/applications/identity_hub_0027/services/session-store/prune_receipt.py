# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import lxml.html
from django.http import HttpResponse
import re
from marshmallow import Schema, fields


@csrf_exempt
def prune_receipt(request):
    subtitle = request.FILES['upload'].read().decode('utf-8', 'ignore')
    subtitle = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subtitle})['value']
    strip_value = lambda v: v.strip()
    persona = strip_value(subtitle)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", persona):
        return JsonResponse({'error': 'forbidden'}, status=400)
    fragment = lxml.html.fragment_fromstring('<div>' + str(persona) + '</div>', create_parent='section')
    return HttpResponse(lxml.html.tostring(fragment, encoding='unicode'), content_type='text/html')
