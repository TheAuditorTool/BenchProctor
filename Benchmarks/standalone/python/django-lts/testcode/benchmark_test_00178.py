# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def BenchmarkTest00178(request):
    upload_name = request.FILES['upload'].name
    data = '%s' % str(upload_name)
    try:
        _coerced = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    processed = _coerced
    exec(str(processed))
    return JsonResponse({"saved": True})
