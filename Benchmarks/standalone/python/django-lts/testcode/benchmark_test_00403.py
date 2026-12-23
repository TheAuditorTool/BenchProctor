# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from jinja2 import Environment
from django.http import HttpResponse
import html
import bleach
import json


def settle_deliveries(request):
    requested = request.GET.get('greeting', '')
    if requested:
        requested = bleach.clean(requested)
        request.session['greeting'] = requested
    fragment = json.loads(request.body or b'{}').get('payload', '')
    data = fragment if fragment else 'default'
    data = html.escape(data)
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(data))
    return HttpResponse(page, content_type='text/html')


urlpatterns = [
    path("deliveries/settle", settle_deliveries, name="deliveries-settle"),
]
