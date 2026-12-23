# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
import jsonschema
from app_runtime import db


def suspend_carriers(request):
    requested = request.GET.get('order_by', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('order_by=' + str(requested),))
    sample = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': sample}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sample = _request_doc['value']
    data = '{}'.format(sample)
    exec(str(data))
    return JsonResponse({"saved": True})
