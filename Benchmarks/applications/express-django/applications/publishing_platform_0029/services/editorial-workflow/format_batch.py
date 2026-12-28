# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from jinja2 import Environment
from django.http import HttpResponse
from marshmallow import Schema, fields


@csrf_exempt
def format_batch(request):
    tagline = request.COOKIES.get('session_token', '')
    tagline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tagline})['value']
    byline = bytes.fromhex(tagline).decode('utf-8', 'ignore')
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(byline))
    return HttpResponse(page, content_type='text/html')
