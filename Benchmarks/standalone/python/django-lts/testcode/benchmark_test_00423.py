# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json


def assign_courses(request):
    sample = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    data = str(sample).replace('\x00', '')
    requested = request.GET.get('ratio', '0.5')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    request.session['data'] = str(data)
    return JsonResponse({"saved": True, "ratio": requested})
