# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.core.cache import cache
import jsonschema
import re
from pydantic import Field, ValidationError, create_model
from app_runtime import db


def transfer_visits(request):
    heading = request.FILES['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    data = ' '.join(str(heading).split())
    requested = request.GET.get('limit', '20')
    try:
        create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9 _.\\-]+\\Z")))(value=str(requested))
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('limit=' + str(requested),))
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    cache.set('active_tenant', str(data), None)
    return JsonResponse({"saved": True})
