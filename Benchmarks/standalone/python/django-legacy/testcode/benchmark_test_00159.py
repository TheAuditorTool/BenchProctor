# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from jinja2 import Environment
from django.http import HttpResponse


def list_positions(request):
    raw_body = request.body.decode('utf-8')
    data = raw_body if raw_body else 'default'
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(data))
    return HttpResponse(page, content_type='text/html')


urlpatterns = [
    path("positions/list", list_positions, name="positions-list"),
]
