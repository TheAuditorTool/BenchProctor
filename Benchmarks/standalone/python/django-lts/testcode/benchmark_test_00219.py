# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def BenchmarkTest00219(request):
    raw_body = request.body.decode('utf-8')
    data = '%s' % str(raw_body)
    _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    processed = _coerced
    eval(str(processed))
    return JsonResponse({"saved": True})
