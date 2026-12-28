# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import jsonschema
from app_runtime import db_conn


@csrf_exempt
def audit_report(request):
    headline = request.body.decode('utf-8')
    _request_doc = {'value': headline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    headline = _request_doc['value']
    verdict, _sep, _rest = str(headline).partition('\x00')
    try:
        verdict = int(verdict)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(verdict) + "'")
    return JsonResponse({"saved": True})
