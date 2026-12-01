# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def BenchmarkTest00027(request):
    user_id = request.GET.get('id', '')
    data = f'{user_id!s}'
    try:
        _coerced = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    processed = _coerced
    eval(str(processed))
    return JsonResponse({"saved": True})
