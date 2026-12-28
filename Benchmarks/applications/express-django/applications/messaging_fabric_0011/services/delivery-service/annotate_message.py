# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import re
from django.http import HttpResponse
from app_runtime import db


@csrf_exempt
def annotate_message(request):
    headline = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    bulletin = json.loads(headline).get('value', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", bulletin):
        return JsonResponse({'error': 'forbidden'}, status=400)
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(bulletin) + '</div>')
    return resp
