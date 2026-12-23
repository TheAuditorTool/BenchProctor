# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
import jsonschema
from app_runtime import db_conn


@csrf_exempt
def validate_profile(request):
    passage = request.COOKIES.get('session_token', '')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    phrase = passage if passage else 'default'
    if not re.fullmatch("^(asc|desc|name|created)$", str(phrase)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db_conn.executemany('UPDATE users SET ' + str(phrase) + ' = NULL WHERE id = ?', [(1,)])
    db_conn.commit()
    return JsonResponse({"saved": True})
