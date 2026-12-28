# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import jsonschema
from app_runtime import db_conn


@csrf_exempt
def enrich_dunning(request):
    wording = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    _request_doc = {'value': wording}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    wording = _request_doc['value']
    strip_value = lambda v: v.strip()
    remittance = strip_value(wording)
    db_conn.executemany('UPDATE users SET bio = ? WHERE id = ?', [(remittance, 1)])
    db_conn.commit()
    return JsonResponse({"saved": True})
