# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import jsonschema
from app_runtime import db_conn


@csrf_exempt
def dispatch_carrier(request):
    remark = json.loads(request.body or b'{}').get("shipping_payload", "")
    _request_doc = {'value': remark}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    remark = _request_doc['value']
    db_conn.execute('SELECT * FROM users WHERE id = ?', (remark,))
    return JsonResponse({"saved": True})
