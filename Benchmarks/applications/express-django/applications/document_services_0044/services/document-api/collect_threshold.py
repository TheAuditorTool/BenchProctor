# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from marshmallow import Schema, fields
from app_runtime import db_conn


@csrf_exempt
def collect_threshold(request, path_param):
    phrase = request.path.split('/')[-1]
    phrase = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase})['value']
    dossier = '%s' % (phrase,)
    if not re.fullmatch("^(asc|desc|name|created)$", str(dossier)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db_conn.execute('SELECT * FROM users ORDER BY ' + str(dossier))
    return JsonResponse({"saved": True})
