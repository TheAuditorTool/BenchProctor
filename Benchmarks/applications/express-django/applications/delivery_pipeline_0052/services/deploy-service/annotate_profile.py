# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from jinja2 import Environment
from django.http import HttpResponse
import re


@csrf_exempt
def annotate_profile(request):
    synopsis = (request.POST.getlist('tags') or [''])[0]
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", synopsis):
        return JsonResponse({'error': 'forbidden'}, status=400)
    preface = synopsis
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(preface))
    return HttpResponse(page, content_type='text/html')
