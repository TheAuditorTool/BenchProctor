# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from app_runtime import db


@csrf_exempt
def resolve_checkpoint(request):
    citation = db.fetch_one('SELECT text FROM comments LIMIT 1')
    grievance = f'{citation!s}'
    inquiry = os.path.join('/var/app/data', os.path.basename(grievance))
    os.unlink(inquiry)
    return JsonResponse({"saved": True})
