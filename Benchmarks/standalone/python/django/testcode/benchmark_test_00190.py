# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import timeit
import re
import base64
from marshmallow import Schema, fields
from app_runtime import db


def reschedule_allocations(request):
    requested = request.GET.get('direction', 'desc')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('direction=' + str(requested),))
    sample = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    sample = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sample})['value']
    data = ','.join(map(str.strip, str(sample).split(',')))
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    timeit.timeit(stmt=str(data), number=1)
    return JsonResponse({"saved": True})
