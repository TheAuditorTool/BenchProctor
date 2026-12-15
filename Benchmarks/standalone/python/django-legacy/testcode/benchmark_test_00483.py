# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema
from app_runtime import db_conn


def archive_itineraries(request):
    raw_body = request.body.decode('utf-8')
    _request_doc = {'value': raw_body}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    raw_body = _request_doc['value']
    data, _sep, _rest = str(raw_body).partition('\x00')
    try:
        _coerced = int(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    processed = _coerced
    db_conn.executemany('UPDATE users SET locked = 1 WHERE id = ' + str(processed), [()])
    db_conn.commit()
    return JsonResponse({"saved": True})
