# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def assign_periods(request):
    chunk = request.POST.get('field', '')
    requested = request.GET.get('threshold', '')
    if requested:
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return JsonResponse({'error': 'invalid number'}, status=400)
    try:
        chunk = float(chunk)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    heading_record = compile(str(chunk), '<rule>', 'exec')
    exec(heading_record)
    return JsonResponse({"saved": True, "threshold": requested})
