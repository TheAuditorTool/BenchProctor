# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def BenchmarkTest00043(request):
    upload_name = request.FILES['upload'].name
    data = f'{upload_name!s}'
    _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    processed = _coerced
    request.session['data'] = str(processed)
    return JsonResponse({"saved": True})
