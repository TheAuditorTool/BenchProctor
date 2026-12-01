# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import re
from app_runtime import db


@csrf_exempt
def export_cart(request):
    transcript = db.fetch_one('SELECT name FROM users LIMIT 1')
    backorder = ' '.join(str(transcript).split())
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", backorder):
        return JsonResponse({'error': 'forbidden'}, status=400)
    voucher = backorder
    os.unlink('/var/app/data/' + str(voucher))
    return JsonResponse({"saved": True})
