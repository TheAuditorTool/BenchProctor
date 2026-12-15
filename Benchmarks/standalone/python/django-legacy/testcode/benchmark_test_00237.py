# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from jinja2 import Environment
from django.http import HttpResponse


def resume_programs(request):
    referer_value = request.META.get('HTTP_REFERER', '')
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(referer_value))
    return HttpResponse(page, content_type='text/html')


urlpatterns = [
    path("programs/resume", resume_programs, name="programs-resume"),
]
