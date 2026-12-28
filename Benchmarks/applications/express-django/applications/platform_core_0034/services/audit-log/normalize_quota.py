# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from marshmallow import Schema, fields
from app_runtime import db_conn


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def normalize_quota(request, path_param):
    subtitle = request.path.split('/')[-1]
    subtitle = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subtitle})['value']
    reader = make_reader(subtitle)
    handshake = reader()
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", handshake):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db_conn.executemany("UPDATE users SET bio = '" + str(handshake) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return JsonResponse({"saved": True})
