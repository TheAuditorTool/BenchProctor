# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import jsonschema
from app_runtime import db_conn


@csrf_exempt
def export_threshold(request):
    synopsis = request.COOKIES.get('session_token', '')
    _request_doc = {'value': synopsis}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    synopsis = _request_doc['value']
    parts = str(synopsis).split(',')
    byline = ' '.join(parts)
    db_conn.executemany('UPDATE "' + str(byline).replace('"', '""') + '" SET locked = 1', [()])
    db_conn.commit()
    return JsonResponse({"saved": True})
