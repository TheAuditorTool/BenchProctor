# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from jinja2 import Environment
from django.http import HttpResponse
import re
from marshmallow import Schema, fields


def rank_fulfillments(request):
    title = request.META.get('HTTP_AUTHORIZATION', '')
    title = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': title})['value']
    if not re.fullmatch("^(asc|desc|name|created)$", str(title)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(title))
    return HttpResponse(page, content_type='text/html')
