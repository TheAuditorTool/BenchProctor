# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re


def BenchmarkTest00066(request):
    ua_value = request.META.get('HTTP_USER_AGENT', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(ua_value)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = ua_value
    code = compile(str(processed), '<rule>', 'exec')
    exec(code)
    return JsonResponse({"saved": True})
