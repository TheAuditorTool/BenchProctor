# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from jinja2 import Environment
from django.http import HttpResponse
import html


@csrf_exempt
def merge_roster(request):
    notice = request.META.get('HTTP_USER_AGENT', '')
    cohort = html.escape(notice)
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(cohort))
    return HttpResponse(page, content_type='text/html')
