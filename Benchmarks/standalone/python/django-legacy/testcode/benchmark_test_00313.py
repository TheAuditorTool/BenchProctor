# SPDX-License-Identifier: Apache-2.0
from jinja2 import Environment
from django.http import HttpResponse


def reschedule_plans(request):
    detail = request.META.get('HTTP_ACCEPT', '')
    data = '%s' % (detail,)
    data = str(data).replace("<script", "")
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(data))
    return HttpResponse(page, content_type='text/html')
