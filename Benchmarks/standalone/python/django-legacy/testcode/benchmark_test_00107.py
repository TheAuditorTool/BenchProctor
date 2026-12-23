# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def restore_tenants(request):
    passage = request.body.decode('utf-8')
    data = str(passage)[:1048576]
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    request.session['data'] = str(data)
    return JsonResponse({"saved": True})
