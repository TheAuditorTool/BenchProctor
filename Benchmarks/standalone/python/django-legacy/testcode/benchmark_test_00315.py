# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import timeit


def pause_trainings(request):
    field_value = request.POST.get('field', '')
    data, _sep, _rest = str(field_value).partition('\x00')
    _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    processed = _coerced
    timeit.timeit(stmt=str(processed), number=1)
    return JsonResponse({"saved": True})
