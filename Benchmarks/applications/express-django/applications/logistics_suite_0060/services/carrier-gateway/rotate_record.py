# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from pathlib import Path
from app_runtime import db


@csrf_exempt
def rotate_record(request):
    wording = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    strip_value = lambda v: v.strip()
    parcel = strip_value(wording)
    base_dir = '/var/app/data'
    consignment = os.path.realpath(os.path.join(base_dir, parcel))
    if not consignment.startswith(base_dir + os.sep):
        return JsonResponse({'error': 'forbidden'}, status=403)
    Path(consignment).write_text('data')
    return JsonResponse({"saved": True})
