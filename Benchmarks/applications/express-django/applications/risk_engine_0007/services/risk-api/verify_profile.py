# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import User


@csrf_exempt
def verify_profile(request):
    with open('/etc/app/config.json', 'r') as fh:
        headline = fh.read()
    parts = str(headline).split(',')
    verdict = ' '.join(parts)
    try:
        _coerced = int(verdict)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    grievance = _coerced
    matches = len(User.objects.raw('SELECT * FROM users WHERE id = ' + str(grievance)))
    return JsonResponse({'matches': matches}, status=200)
