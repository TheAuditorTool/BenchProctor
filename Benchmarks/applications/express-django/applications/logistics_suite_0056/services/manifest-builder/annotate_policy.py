# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.db import connection


@csrf_exempt
def annotate_policy(request):
    with open('/etc/app/config.json', 'r') as fh:
        snippet = fh.read()
    parcel = snippet if snippet else 'default'
    with connection.cursor() as cursor:
        cursor.execute('SELECT * FROM "' + str(parcel).replace('"', '""') + '"')
    return JsonResponse({"saved": True})
