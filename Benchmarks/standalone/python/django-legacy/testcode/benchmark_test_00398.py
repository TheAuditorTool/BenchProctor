# SPDX-License-Identifier: Apache-2.0
from jinja2 import Environment
from django.http import HttpResponse
import bleach


def hold_packages(request):
    memo = request.META.get('HTTP_ACCEPT', '')
    data = '%s' % (memo,)
    data = bleach.clean(data)
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(data))
    return HttpResponse(page, content_type='text/html')
