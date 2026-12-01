# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def BenchmarkTest00047(request):
    upload_name = request.FILES['upload'].name
    data = ' '.join(str(upload_name).split())
    try:
        _coerced = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    processed = _coerced
    request.session['data'] = str(processed)
    return JsonResponse({"saved": True})
