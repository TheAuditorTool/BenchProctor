# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import jsonschema
from app_runtime import db_conn


@csrf_exempt
def archive_window(request):
    remark = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    _request_doc = {'value': remark}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    remark = _request_doc['value']
    remittance = bytes.fromhex(remark).decode('utf-8', 'ignore')
    db_conn.executemany("UPDATE users SET bio = '" + str(remittance) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return JsonResponse({"saved": True})
