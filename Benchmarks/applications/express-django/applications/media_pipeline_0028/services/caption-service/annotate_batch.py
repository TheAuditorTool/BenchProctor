# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
from app_runtime import db_conn


@csrf_exempt
def annotate_batch(request):
    citation = requests.get('https://api.partner.example.com/v1/profile').text
    rendition = citation if citation else 'default'
    try:
        rendition = int(rendition)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    db_conn.executemany('UPDATE users SET locked = 1 WHERE id = ' + str(rendition), [()])
    db_conn.commit()
    return JsonResponse({"saved": True})
