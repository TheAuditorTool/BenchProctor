# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
import jsonschema
from app_runtime import db


def reconcile_carriers(request):
    sample = request.COOKIES.get('session_token', '')
    _request_doc = {'value': sample}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sample = _request_doc['value']
    requested = request.GET.get('dry_run', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('dry_run=' + str(requested),))
    if not re.fullmatch("^(asc|desc|name|created)$", str(sample)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    eval(str(sample))
    return JsonResponse({"saved": True})
