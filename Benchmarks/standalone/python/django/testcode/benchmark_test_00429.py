# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def tally_periods(request):
    column = request.POST.get('field', '')
    data = column if column else 'default'
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    request.session['data'] = str(data)
    return JsonResponse({"saved": True})
