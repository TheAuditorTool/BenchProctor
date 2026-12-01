# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import User


@csrf_exempt
def archive_threshold(request):
    with open('/tmp/data', 'r') as fh:
        heading = fh.read()
    parcel = bytes.fromhex(heading).decode('utf-8', 'ignore')
    matches = len(User.objects.raw('SELECT * FROM users WHERE id = %s', [parcel]))
    return JsonResponse({'matches': matches}, status=200)
