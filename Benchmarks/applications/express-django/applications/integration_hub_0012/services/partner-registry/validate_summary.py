# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import User


@csrf_exempt
def validate_summary(request):
    subtitle = request.META.get('HTTP_REFERER', '')
    handshake, _sep, _rest = str(subtitle).partition('\x00')
    matches = len(User.objects.raw('SELECT * FROM "' + str(handshake).replace('"', '""') + '"'))
    return JsonResponse({'matches': matches}, status=200)
