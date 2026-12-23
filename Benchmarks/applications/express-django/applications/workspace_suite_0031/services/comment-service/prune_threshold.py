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
def prune_threshold(request):
    caption = request.META.get('HTTP_REFERER', '')
    caption = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': caption})['value']
    reader = make_reader(caption)
    synopsis = reader()
    db_conn.execute('SELECT * FROM users WHERE id = :id', {'id': synopsis})
    return JsonResponse({"saved": True})
