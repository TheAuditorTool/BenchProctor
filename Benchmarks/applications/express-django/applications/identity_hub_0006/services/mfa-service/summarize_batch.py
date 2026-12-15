# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import jsonschema
from app_runtime import db_conn


@csrf_exempt
def summarize_batch(request):
    excerpt = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    _request_doc = {'value': excerpt}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    excerpt = _request_doc['value']
    def normalize(value):
        return value.strip()
    persona = normalize(excerpt)
    db_conn.executemany('UPDATE users SET bio = ? WHERE id = ?', [(persona, 1)])
    db_conn.commit()
    return JsonResponse({"saved": True})
