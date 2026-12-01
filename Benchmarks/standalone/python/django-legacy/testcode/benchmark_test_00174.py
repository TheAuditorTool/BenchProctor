# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def BenchmarkTest00174(request):
    auth_header = request.META.get('HTTP_AUTHORIZATION', '')
    kind = 'json' if str(auth_header).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(auth_header).strip()
        case _:
            data = str(auth_header)
    request.session['data'] = str(data)
    return JsonResponse({"saved": True})
