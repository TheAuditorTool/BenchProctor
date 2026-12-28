# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from jinja2 import Environment
from django.http import HttpResponse
import html
from marshmallow import Schema, fields


@csrf_exempt
def collect_snapshot(request):
    tagline = request.META.get('HTTP_AUTHORIZATION', '')
    tagline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tagline})['value']
    parts = str(tagline).split(',')
    byline = ' '.join(parts)
    byline = html.escape(byline)
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(byline))
    return HttpResponse(page, content_type='text/html')
