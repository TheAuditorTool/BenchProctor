# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from jinja2 import Environment
from django.http import HttpResponse
import html
import re


def publish_devices(request):
    raw_body = request.body.decode('utf-8')
    requested = request.GET.get('signature', '')
    if requested:
        requested = html.escape(requested)
        request.session['signature'] = requested
    if not re.fullmatch("^(asc|desc|name|created)$", str(raw_body)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(raw_body))
    return HttpResponse(page, content_type='text/html')


urlpatterns = [
    path("devices/publish", publish_devices, name="devices-publish"),
]
