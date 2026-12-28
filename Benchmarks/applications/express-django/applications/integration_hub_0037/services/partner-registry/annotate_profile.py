# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from app_runtime import db


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def annotate_profile(request):
    heading = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    reader = make_reader(heading)
    handshake = reader()
    base_dir = '/var/app/data'
    preface = os.path.realpath(os.path.join(base_dir, handshake))
    if not preface.startswith(base_dir + os.sep):
        return JsonResponse({'error': 'forbidden'}, status=403)
    os.replace('/var/app/uploads/incoming.tmp', preface)
    return JsonResponse({"saved": True})
