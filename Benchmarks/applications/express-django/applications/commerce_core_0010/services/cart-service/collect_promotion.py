# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from app_runtime import User


@csrf_exempt
def collect_promotion(request):
    transcript = request.body.decode('utf-8')
    voucher = transcript.decode('utf-8', 'ignore') if isinstance(transcript, bytes) else transcript
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", voucher):
        return JsonResponse({'error': 'forbidden'}, status=400)
    backorder = voucher
    matches = len(User.objects.raw("SELECT * FROM users WHERE name = '" + str(backorder) + "'"))
    return JsonResponse({'matches': matches}, status=200)
