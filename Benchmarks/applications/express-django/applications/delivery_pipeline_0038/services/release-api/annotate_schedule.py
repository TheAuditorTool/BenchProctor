# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.db import connection


@csrf_exempt
def annotate_schedule(request):
    heading = request.FILES['upload'].read().decode('utf-8', 'ignore')
    try:
        heading = int(heading)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    with connection.cursor() as cursor:
        cursor.executescript('SELECT * FROM users WHERE id = ' + str(heading))
    return JsonResponse({"saved": True})
