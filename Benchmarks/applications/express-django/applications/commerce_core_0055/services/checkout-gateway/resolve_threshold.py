# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from app_runtime import db


@csrf_exempt
def resolve_threshold(request):
    transcript = request.POST.get('field', '')
    if transcript:
        backorder = transcript
    else:
        backorder = ''
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", backorder):
        return JsonResponse({'error': 'forbidden'}, status=400)
    voucher = backorder
    db.execute("SELECT * FROM users WHERE id = '" + str(voucher) + "'")
    return JsonResponse({"saved": True})
