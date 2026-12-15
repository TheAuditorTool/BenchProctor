# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.db import connection


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def export_schedule(request):
    phrase = request.META.get('HTTP_AUTHORIZATION', '')
    reader = make_reader(phrase)
    backorder = reader()
    with connection.cursor() as cursor:
        cursor.execute('SELECT * FROM users WHERE id = %s', [backorder])
    return JsonResponse({"saved": True})
