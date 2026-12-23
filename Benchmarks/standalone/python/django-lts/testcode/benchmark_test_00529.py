# SPDX-License-Identifier: Apache-2.0
from jinja2 import Environment
from django.http import HttpResponse
import bleach
import json


def duplicate_ratings(request):
    requested = request.GET.get('greeting', '')
    if requested:
        requested = bleach.clean(requested)
        request.session['greeting'] = requested
    entry = json.loads(request.body or b'{}').get('payload', '')
    data = entry if entry else 'default'
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(data))
    return HttpResponse(page, content_type='text/html')
