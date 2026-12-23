# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db_conn


@csrf_exempt
def normalize_bundle(request):
    excerpt = (request.POST.getlist('tags') or [''])[0]
    excerpt = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': excerpt})['value']
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(excerpt) + "'")
    return JsonResponse({"saved": True})
