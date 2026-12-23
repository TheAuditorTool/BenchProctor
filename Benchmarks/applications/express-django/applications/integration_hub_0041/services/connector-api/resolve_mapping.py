# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import db_conn


@csrf_exempt
def resolve_mapping(request):
    with open('/tmp/data', 'r') as fh:
        synopsis = fh.read()
    handshake = synopsis if synopsis else 'default'
    db_conn.executemany("UPDATE users SET bio = '" + str(handshake) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return JsonResponse({"saved": True})
