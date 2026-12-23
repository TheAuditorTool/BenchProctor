# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import timeit
import json
import re
from pydantic import create_model
from app_runtime import db


def finalize_events(request):
    draft = json.loads(request.body or b'{}').get('payload', '')
    draft = create_model('_RequestModel', value=(str | None, None))(value=draft).value
    content_unit = {'value': draft}
    data = content_unit.get('value', '')
    requested = request.GET.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('sort=' + str(requested),))
    timeit.timeit(stmt=str(data), number=1)
    return JsonResponse({"saved": True})
