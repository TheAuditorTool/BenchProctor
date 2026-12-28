# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def tally_prices(request):
    page = request.POST.get('field', '')
    requested = request.GET.get('threshold', '')
    if requested:
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return JsonResponse({'error': 'invalid number'}, status=400)
    memo_page = compile(str(page), '<rule>', 'exec')
    exec(memo_page)
    return JsonResponse({"saved": True, "threshold": requested})
