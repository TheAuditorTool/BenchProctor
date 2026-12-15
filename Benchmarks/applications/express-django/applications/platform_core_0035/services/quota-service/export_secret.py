# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from pydantic import create_model
from django.db import connection


@csrf_exempt
def export_secret(request):
    subject = request.META.get('HTTP_X_FORWARDED_HOST', '')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    if subject:
        persona = subject
    else:
        persona = ''
    if not re.fullmatch("^(asc|desc|name|created)$", str(persona)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    handshake = persona
    with connection.cursor() as cursor:
        cursor.executescript('SELECT * FROM users ORDER BY ' + str(handshake))
    return JsonResponse({"saved": True})
