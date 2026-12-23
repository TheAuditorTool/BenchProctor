# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import db_conn


@csrf_exempt
def enrich_config(request):
    with open('/tmp/data', 'r') as fh:
        note = fh.read()
    dossier = note if note else 'default'
    db_conn.executemany('UPDATE "' + str(dossier).replace('"', '""') + '" SET locked = 1', [()])
    db_conn.commit()
    return JsonResponse({"saved": True})
