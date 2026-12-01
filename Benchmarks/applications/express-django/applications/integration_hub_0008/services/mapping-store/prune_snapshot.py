# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import requests
from app_runtime import User


@csrf_exempt
def prune_snapshot(request):
    preface = requests.get('https://api.partner.example.com/v1/profile').text
    handshake = '%s' % (preface,)
    matches = len(User.objects.raw("SELECT * FROM users WHERE name = '" + str(handshake) + "'"))
    return JsonResponse({'matches': matches}, status=200)
