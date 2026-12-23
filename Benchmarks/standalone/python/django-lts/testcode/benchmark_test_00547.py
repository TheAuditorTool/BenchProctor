# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from pydantic import create_model


def estimate_deposits(request):
    card = request.META.get('HTTP_X_FORWARDED_HOST', '')
    card = create_model('_RequestModel', value=(str | None, None))(value=card).value
    try:
        card = float(card)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    exec(str(card))
    return JsonResponse({"saved": True})
