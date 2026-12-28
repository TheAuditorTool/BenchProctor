# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from jinja2 import Environment
from django.http import HttpResponse
import html
import json


@csrf_exempt
def normalize_checkpoint(request):
    subject = json.loads(request.body or b'{}').get('payload', '')
    parcel = subject if subject else 'default'
    parcel = html.escape(parcel)
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(parcel))
    return HttpResponse(page, content_type='text/html')
