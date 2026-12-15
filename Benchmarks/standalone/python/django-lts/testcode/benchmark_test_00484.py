# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import timeit


def hold_departments(request):
    raw_body = request.body.decode('utf-8')
    data, _sep, _rest = str(raw_body).partition('\x00')
    _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    processed = _coerced
    timeit.timeit(stmt=str(processed), number=1)
    return JsonResponse({"saved": True})
