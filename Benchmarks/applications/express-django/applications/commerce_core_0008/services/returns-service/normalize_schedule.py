# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import jsonschema
from app_runtime import db_conn


@csrf_exempt
def normalize_schedule(request):
    snippet = request.COOKIES.get('session_token', '')
    _request_doc = {'value': snippet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    snippet = _request_doc['value']
    if snippet:
        voucher = snippet
    else:
        voucher = ''
    db_conn.executemany("UPDATE users SET bio = '" + str(voucher) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return JsonResponse({"saved": True})
