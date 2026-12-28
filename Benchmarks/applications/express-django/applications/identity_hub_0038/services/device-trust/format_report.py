# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from jinja2 import Environment
from django.http import HttpResponse
import html
from app_runtime import db


@csrf_exempt
def format_report(request):
    tagline = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    parts = []
    for token in str(tagline).split(','):
        parts.append(token.strip())
    persona = ','.join(parts)
    persona = html.escape(persona)
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(persona))
    return HttpResponse(page, content_type='text/html')
