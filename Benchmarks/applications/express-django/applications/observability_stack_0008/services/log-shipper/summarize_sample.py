# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from pathlib import Path
from app_runtime import db


@csrf_exempt
def summarize_sample(request):
    preface = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    if preface:
        gauge = preface
    else:
        gauge = ''
    cohort = os.path.join('/var/app/data', os.path.basename(gauge))
    Path(cohort).write_text('data')
    return JsonResponse({"saved": True})
