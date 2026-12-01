# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def BenchmarkTest00033(request):
    header_value = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    strip_value = lambda v: v.strip()
    data = strip_value(header_value)
    _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    processed = _coerced
    code = compile(str(processed), '<rule>', 'exec')
    exec(code)
    return JsonResponse({"saved": True})
