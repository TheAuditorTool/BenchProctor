# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.db import connection


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def build_schedule(request):
    caption = request.META.get('HTTP_USER_AGENT', '')
    reader = make_reader(caption)
    gauge = reader()
    with connection.cursor() as cursor:
        cursor.execute('SELECT * FROM users WHERE id = %s', [gauge])
    return JsonResponse({"saved": True})
