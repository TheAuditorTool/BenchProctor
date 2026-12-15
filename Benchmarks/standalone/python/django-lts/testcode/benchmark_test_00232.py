# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
import jsonschema
from app_runtime import db_conn


def summarize_venues(request):
    raw_body = request.body.decode('utf-8')
    _request_doc = {'value': raw_body}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    raw_body = _request_doc['value']
    if raw_body:
        data = raw_body
    else:
        data = ''
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = data
    db_conn.execute('SELECT * FROM users ORDER BY ' + str(processed))
    return JsonResponse({"saved": True})
