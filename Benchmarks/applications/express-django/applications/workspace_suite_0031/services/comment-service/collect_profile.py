# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from jinja2 import Environment
from django.http import HttpResponse
import re
from marshmallow import Schema, fields


@csrf_exempt
def collect_profile(request):
    caption = request.COOKIES.get('session_token', '')
    caption = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': caption})['value']
    synopsis = ' '.join(str(caption).split())
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", synopsis):
        return JsonResponse({'error': 'forbidden'}, status=400)
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(synopsis))
    return HttpResponse(page, content_type='text/html')
