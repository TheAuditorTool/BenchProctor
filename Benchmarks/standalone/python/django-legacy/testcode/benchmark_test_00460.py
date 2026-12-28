# SPDX-License-Identifier: Apache-2.0
from jinja2 import Environment
from django.http import HttpResponse
import html


def confirm_positions(request):
    raw_body = request.body.decode('utf-8')
    requested = request.GET.get('signature', '')
    if requested:
        requested = html.escape(requested)
        request.session['signature'] = requested
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(raw_body))
    return HttpResponse(page, content_type='text/html')
