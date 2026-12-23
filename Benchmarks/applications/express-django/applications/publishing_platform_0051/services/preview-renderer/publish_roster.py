# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.http import HttpResponse
from django.template import Template, Context
import re


@csrf_exempt
def publish_roster(request):
    note = request.META.get('HTTP_USER_AGENT', '')
    byline = str(note).replace('\x00', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(byline)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(byline)}))
    return HttpResponse(page)
