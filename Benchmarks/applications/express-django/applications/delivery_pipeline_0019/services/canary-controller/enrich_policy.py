# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import jsonschema
from app_runtime import db_conn


@csrf_exempt
def enrich_policy(request):
    memo = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    _request_doc = {'value': memo}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    memo = _request_doc['value']
    parts = str(memo).split(',')
    subject = ' '.join(parts)
    db_conn.executemany('UPDATE users SET bio = :bio WHERE id = :id', [{'bio': subject, 'id': 1}])
    db_conn.commit()
    return JsonResponse({"saved": True})
