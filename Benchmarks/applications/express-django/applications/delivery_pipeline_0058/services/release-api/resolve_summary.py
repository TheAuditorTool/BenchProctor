# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
import jsonschema
from app_runtime import db_conn


@csrf_exempt
def resolve_summary(request):
    footnote = request.COOKIES.get('session_token', '')
    _request_doc = {'value': footnote}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    footnote = _request_doc['value']
    summary = base64.b64decode(footnote).decode('utf-8', 'ignore')
    db_conn.executemany('UPDATE users SET bio = :bio WHERE id = :id', [{'bio': summary, 'id': 1}])
    db_conn.commit()
    return JsonResponse({"saved": True})
