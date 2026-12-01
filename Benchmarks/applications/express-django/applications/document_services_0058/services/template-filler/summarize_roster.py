# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.http import HttpResponse
import re


@csrf_exempt
def summarize_roster(request):
    heading = request.META.get('HTTP_REFERER', '')
    def normalize(value):
        return value.strip()
    addendum = normalize(heading)
    if not re.fullmatch("^(asc|desc|name|created)$", str(addendum)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    dossier = addendum
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(dossier) + '</div>')
    return resp
