# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from app_runtime import db_conn, redis_client


@csrf_exempt
def annotate_policy(request):
    preface = redis_client.get('user_data')
    if preface:
        bulletin = preface
    else:
        bulletin = ''
    if not re.fullmatch("^(asc|desc|name|created)$", str(bulletin)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db_conn.executemany('UPDATE users SET ' + str(bulletin) + ' = NULL WHERE id = ?', [(1,)])
    db_conn.commit()
    return JsonResponse({"saved": True})
