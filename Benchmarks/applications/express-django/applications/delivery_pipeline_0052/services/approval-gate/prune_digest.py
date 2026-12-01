# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from django.http import HttpResponse
from django.template import Template, Context


@csrf_exempt
def prune_digest(request):
    synopsis = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    strip_value = lambda v: v.strip()
    citation = strip_value(synopsis)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", citation):
        return JsonResponse({'error': 'forbidden'}, status=400)
    preface = citation
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(preface)}))
    return HttpResponse(page)
