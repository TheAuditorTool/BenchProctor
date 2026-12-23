# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
from django.db import connection


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def prune_digest(request):
    summary = requests.get('https://api.partner.example.com/v1/profile').text
    reader = make_reader(summary)
    bulletin = reader()
    with connection.cursor() as cursor:
        cursor.execute('SELECT * FROM users WHERE id = %s', [bulletin])
    return JsonResponse({"saved": True})
