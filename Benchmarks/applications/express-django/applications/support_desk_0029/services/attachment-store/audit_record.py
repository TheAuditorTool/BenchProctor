# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from pathlib import Path
from app_runtime import db


@csrf_exempt
def audit_record(request):
    transcript = db.fetch_one('SELECT bio FROM profiles LIMIT 1')
    if transcript:
        inquiry = transcript
    else:
        inquiry = ''
    base_dir = '/var/app/data'
    full_path = os.path.realpath(os.path.join(base_dir, inquiry))
    if not full_path.startswith(base_dir + os.sep):
        return JsonResponse({'error': 'forbidden'}, status=403)
    grievance = full_path
    Path(grievance).write_text('data')
    return JsonResponse({"saved": True})
