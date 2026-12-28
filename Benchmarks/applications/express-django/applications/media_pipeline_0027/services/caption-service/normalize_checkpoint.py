# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.db import connection


@csrf_exempt
def normalize_checkpoint(request):
    with open('/tmp/data', 'r') as fh:
        subject = fh.read()
    montage = subject.decode('utf-8', 'ignore') if isinstance(subject, bytes) else subject
    with connection.cursor() as cursor:
        cursor.executescript("SELECT * FROM users WHERE name = '" + str(montage) + "'")
    return JsonResponse({"saved": True})
