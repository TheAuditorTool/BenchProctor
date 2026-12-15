# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def update_quotes(request):
    forwarded_host = request.META.get('HTTP_X_FORWARDED_HOST', '')
    data = '%s' % str(forwarded_host)
    try:
        _coerced = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    processed = _coerced
    request.session['data'] = str(processed)
    return JsonResponse({"saved": True})
