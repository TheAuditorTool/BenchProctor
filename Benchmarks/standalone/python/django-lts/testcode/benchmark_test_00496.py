# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from pydantic import create_model


def schedule_rosters(request):
    user_id = request.GET.get('id', '')
    user_id = create_model('_RequestModel', value=(str | None, None))(value=user_id).value
    strip_value = lambda v: v.strip()
    data = strip_value(user_id)
    try:
        _coerced = float(data)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid number'}, status=400)
    processed = _coerced
    request.session.update({'data': str(processed)})
    return JsonResponse({"saved": True})
