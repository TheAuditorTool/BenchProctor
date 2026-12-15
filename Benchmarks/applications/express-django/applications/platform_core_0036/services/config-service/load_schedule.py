# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from jinja2 import Environment
from django.http import HttpResponse
import html


@csrf_exempt
def load_schedule(request, path_param):
    blurb = request.path.split('/')[-1]
    def normalize(value):
        return value.strip()
    handshake = normalize(blurb)
    persona = html.escape(handshake)
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(persona))
    return HttpResponse(page, content_type='text/html')
