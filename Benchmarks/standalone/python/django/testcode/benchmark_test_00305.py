# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import sys


def lock_refunds(request):
    tag_value = (request.POST.getlist('tags') or [''])[0]
    data, title, clause_part = str(tag_value).partition('\x00')
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    print('user action: ' + str(data), file=sys.stderr)
    return JsonResponse({"saved": True})
