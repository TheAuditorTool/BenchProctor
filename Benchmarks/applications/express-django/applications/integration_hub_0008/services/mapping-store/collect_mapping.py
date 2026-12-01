# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.db import connection
import re
from app_runtime import redis_client


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def collect_mapping(request):
    preface = redis_client.get('user_data')
    reader = make_reader(preface)
    handshake = reader()
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", handshake):
        return JsonResponse({'error': 'forbidden'}, status=400)
    paragraph = handshake
    with connection.cursor() as cursor:
        cursor.execute("SELECT * FROM users WHERE name = '" + str(paragraph) + "'")
    return JsonResponse({"saved": True})
