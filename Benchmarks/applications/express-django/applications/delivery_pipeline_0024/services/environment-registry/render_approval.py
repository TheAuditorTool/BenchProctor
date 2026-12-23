# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from django.http import HttpResponse
from app_runtime import db


@csrf_exempt
def render_approval(request):
    passage = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    heading = bytes.fromhex(passage).decode('utf-8', 'ignore')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", heading):
        return JsonResponse({'error': 'forbidden'}, status=400)
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(heading) + '</div>')
    return resp
