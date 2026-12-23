# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import timeit
import json
import re
from pydantic import create_model
from app_runtime import db


def publish_appointments(request):
    extent = json.loads(request.body or b'{}').get('payload', '')
    extent = create_model('_RequestModel', value=(str | None, None))(value=extent).value
    portion_item = {'value': extent}
    data = portion_item.get('value', '')
    requested = request.GET.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('sort=' + str(requested),))
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    timeit.timeit(stmt=str(data), number=1)
    return JsonResponse({"saved": True})
