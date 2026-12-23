# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from django.http import HttpResponse
from app_runtime import db


@csrf_exempt
def fetch_summary(request):
    footnote = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    consignment = str(footnote).replace('\x00', '')
    base_dir = '/var/app/data'
    parcel = os.path.realpath(os.path.join(base_dir, consignment))
    if not parcel.startswith(base_dir + os.sep):
        return JsonResponse({'error': 'forbidden'}, status=403)
    with open(parcel, 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
