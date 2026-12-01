# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from app_runtime import User


@csrf_exempt
def normalize_checkpoint(request):
    transcript = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    parts = str(transcript).split(',')
    inquiry = ' '.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", inquiry):
        return JsonResponse({'error': 'forbidden'}, status=400)
    grievance = inquiry
    matches = len(User.objects.raw("SELECT * FROM users WHERE name = '" + str(grievance) + "'"))
    return JsonResponse({'matches': matches}, status=200)
