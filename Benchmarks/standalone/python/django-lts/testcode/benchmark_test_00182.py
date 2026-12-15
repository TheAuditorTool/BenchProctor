# SPDX-License-Identifier: Apache-2.0
from jinja2 import Environment
from django.http import HttpResponse
import bleach


def list_venues(request):
    raw_body = request.body.decode('utf-8')
    if raw_body:
        data = raw_body
    else:
        data = ''
    display_name = request.GET.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(data))
    return HttpResponse(page, content_type='text/html')
