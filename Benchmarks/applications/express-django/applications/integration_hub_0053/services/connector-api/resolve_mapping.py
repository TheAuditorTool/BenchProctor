# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import db, db_conn


@csrf_exempt
def resolve_mapping(request):
    wording = db.fetch_one('SELECT bio FROM profiles LIMIT 1')['bio']
    if wording:
        handshake = wording
    else:
        handshake = ''
    db_conn.executemany("UPDATE users SET bio = '" + str(handshake) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return JsonResponse({"saved": True})
