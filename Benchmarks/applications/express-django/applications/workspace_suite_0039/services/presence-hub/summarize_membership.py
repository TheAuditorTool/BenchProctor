# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from jinja2 import Environment
from django.http import HttpResponse
import re


@csrf_exempt
def summarize_membership(request):
    headline = request.body.decode('utf-8')
    heading = json.loads(headline).get('value', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(heading)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    footnote = heading
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(footnote))
    return HttpResponse(page, content_type='text/html')
