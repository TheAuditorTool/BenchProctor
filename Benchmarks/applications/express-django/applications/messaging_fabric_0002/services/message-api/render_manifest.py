# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from jinja2 import Environment
from django.http import HttpResponse
import bleach
from app_runtime import db


@csrf_exempt
def render_manifest(request):
    phrase = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    bulletin = phrase if phrase else 'default'
    bulletin = bleach.clean(bulletin)
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(bulletin))
    return HttpResponse(page, content_type='text/html')
