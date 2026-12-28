# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
from django.http import FileResponse
import os
from app_runtime import db


@csrf_exempt
def compact_snapshot(request):
    subject = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    montage = base64.b64decode(subject).decode('utf-8', 'ignore')
    base_dir = '/var/app/data'
    rendition = os.path.realpath(os.path.join(base_dir, montage))
    if not rendition.startswith(base_dir + os.sep):
        return JsonResponse({'error': 'forbidden'}, status=403)
    return FileResponse(open(rendition, 'rb'))
