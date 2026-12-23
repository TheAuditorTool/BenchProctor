# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db_conn


@csrf_exempt
def enrich_header(request, path_param):
    blurb = request.path.split('/')[-1]
    blurb = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': blurb})['value']
    parts = str(blurb).split(',')
    handshake = ' '.join(parts)
    db_conn.execute('SELECT * FROM "' + str(handshake).replace('"', '""') + '"')
    return JsonResponse({"saved": True})
