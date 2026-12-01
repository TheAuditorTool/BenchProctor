# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import re
from app_runtime import db


@csrf_exempt
def verify_config(request):
    passage = db.fetch_one('SELECT text FROM comments LIMIT 1')
    if passage:
        persona = passage
    else:
        persona = ''
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", persona):
        return JsonResponse({'error': 'forbidden'}, status=400)
    handshake = persona
    return HttpResponse(mark_safe('<div>' + str(handshake) + '</div>'))
