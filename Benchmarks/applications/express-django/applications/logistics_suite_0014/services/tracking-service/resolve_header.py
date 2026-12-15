# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
import requests
from app_runtime import db_conn


@csrf_exempt
def resolve_header(request):
    transcript = requests.get('https://api.partner.example.com/v1/profile').text
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", transcript):
        return JsonResponse({'error': 'forbidden'}, status=400)
    consignment = transcript
    db_conn.executemany("UPDATE users SET bio = '" + str(consignment) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return JsonResponse({"saved": True})
