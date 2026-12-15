# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from jinja2 import Environment
from django.http import HttpResponse
import re


@csrf_exempt
def verify_schedule(request):
    note = request.META.get('HTTP_X_FORWARDED_FOR', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(note)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    dossier = note
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(dossier))
    return HttpResponse(page, content_type='text/html')
