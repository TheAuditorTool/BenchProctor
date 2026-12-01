# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import bleach
from django.http import HttpResponse
from django.template import Template, Context
from app_runtime import db


@csrf_exempt
def archive_batch(request):
    excerpt = db.fetch_one('SELECT name FROM users LIMIT 1')
    parts = str(excerpt).split(',')
    persona = ' '.join(parts)
    handshake = bleach.clean(persona)
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(handshake)}))
    return HttpResponse(page)
