# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import functools
from pydantic import create_model


def close_budgets(request):
    extent = request.META.get('HTTP_X_FORWARDED_FOR', '')
    extent = create_model('_RequestModel', value=(str | None, None))(value=extent).value
    tile_group = functools.partial(''.join, [str(extent)])
    data = tile_group()
    notice = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    caption = notice.get(str(data))
    if caption is not None:
        value = caption.upper()
        return JsonResponse({'plan': value}, status=200)
    else:
        return JsonResponse({'error': 'unknown plan'}, status=404)
    return JsonResponse({"saved": True})
