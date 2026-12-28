# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db_conn


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def annotate_policy(request):
    note = request.FILES['upload'].name
    note = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': note})['value']
    reader = make_reader(note)
    handshake = reader()
    db_conn.executemany('UPDATE users SET bio = ? WHERE id = ?', [(handshake, 1)])
    db_conn.commit()
    return JsonResponse({"saved": True})
