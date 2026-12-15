# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from jinja2 import Environment
from django.http import HttpResponse
import re


def show_venues(request):
    referer_value = request.META.get('HTTP_REFERER', '')
    data = '{}'.format(referer_value)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = data
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(processed))
    return HttpResponse(page, content_type='text/html')
