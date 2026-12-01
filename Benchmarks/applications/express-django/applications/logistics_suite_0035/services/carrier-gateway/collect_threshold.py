# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import re
from app_runtime import db


@csrf_exempt
def collect_threshold(request):
    phrase = db.fetch_one('SELECT name FROM users LIMIT 1')
    parts = str(phrase).split(',')
    parcel = ' '.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", parcel):
        return JsonResponse({'error': 'forbidden'}, status=400)
    consignment = parcel
    os.unlink('/var/app/data/' + str(consignment))
    return JsonResponse({"saved": True})
