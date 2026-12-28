# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from jinja2 import Environment
from django.http import HttpResponse
import bleach
from app_runtime import db


@csrf_exempt
def load_artifact(request):
    citation = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    citation = bleach.clean(citation)
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(citation))
    return HttpResponse(page, content_type='text/html')
