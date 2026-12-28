# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from marshmallow import Schema, fields
from app_runtime import db_conn


@csrf_exempt
def prune_config(request, path_param):
    phrase = request.path.split('/')[-1]
    phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
    parts = str(phrase).split(',')
    rendition = ' '.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", rendition):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db_conn.executemany("UPDATE users SET bio = '" + str(rendition) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return JsonResponse({"saved": True})
