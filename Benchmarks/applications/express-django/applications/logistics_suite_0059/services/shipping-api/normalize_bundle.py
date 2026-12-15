# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import db, db_conn


@csrf_exempt
def normalize_bundle(request):
    phrase = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    consignment = phrase if phrase else 'default'
    db_conn.execute('SELECT * FROM "' + str(consignment).replace('"', '""') + '"')
    return JsonResponse({"saved": True})
