# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import User


@csrf_exempt
def export_record(request):
    subtitle = request.META.get('HTTP_REFERER', '')
    gauge = str(subtitle).replace('\x00', '')
    try:
        _coerced = int(gauge)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    cohort = _coerced
    matches = len(User.objects.raw('SELECT * FROM users WHERE id = ' + str(cohort)))
    return JsonResponse({'matches': matches}, status=200)
