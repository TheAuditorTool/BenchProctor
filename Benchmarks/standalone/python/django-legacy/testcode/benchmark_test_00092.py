# SPDX-License-Identifier: Apache-2.0
from jinja2 import Environment
from django.http import HttpResponse


def estimate_suppliers(request):
    quote = request.META.get('HTTP_USER_AGENT', '')
    data, record_row, portion = str(quote).partition('\x00')
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(data))
    return HttpResponse(page, content_type='text/html')
