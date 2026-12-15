# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.http import HttpResponse
import re
from app_runtime import db


@csrf_exempt
def rotate_manifest(request):
    citation = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    strip_value = lambda v: v.strip()
    dunning = strip_value(citation)
    if not re.fullmatch("^(asc|desc|name|created)$", str(dunning)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    remittance = dunning
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(remittance) + '</div>')
    return resp
