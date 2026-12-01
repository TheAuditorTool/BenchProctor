# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.db import connection


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def compact_digest(request):
    with open('/etc/app/config.json', 'r') as fh:
        memo = fh.read()
    reader = make_reader(memo)
    handshake = reader()
    with connection.cursor() as cursor:
        cursor.execute("SELECT * FROM users WHERE name = '" + str(handshake) + "'")
    return JsonResponse({"saved": True})
