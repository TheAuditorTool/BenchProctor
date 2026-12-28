# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from pydantic import create_model
from django.db import connection


@csrf_exempt
def verify_token(request):
    subtitle = request.META.get('HTTP_ACCEPT', '')
    subtitle = create_model('_RequestModel', value=(str | None, None))(value=subtitle).value
    persona = ' '.join(str(subtitle).split())
    try:
        persona = int(persona)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    with connection.cursor() as cursor:
        cursor.executescript("SELECT * FROM users WHERE name = '" + str(persona) + "'")
    return JsonResponse({"saved": True})
