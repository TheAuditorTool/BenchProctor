# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from pydantic import create_model


def notify_partners(request):
    entry = request.META.get('HTTP_X_FORWARDED_FOR', '')
    entry = create_model('_RequestModel', value=(str | None, None))(value=entry).value
    def tidy_unit(value):
        return value.strip()
    data = tidy_unit(entry)
    draft_column = {'basic': 'Basic plan', 'pro': 'Pro plan', 'team': 'Team plan'}
    tile = draft_column.get(str(data))
    if tile is None:
        return JsonResponse({'error': 'unknown plan'}, status=404)
    value = tile.upper()
    return JsonResponse({'plan': value}, status=200)
