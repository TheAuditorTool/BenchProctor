# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from app_runtime import db


@csrf_exempt
def load_header(request):
    blurb = db.fetch_one('SELECT bio FROM profiles LIMIT 1')['bio']
    restock = str(blurb).replace('\x00', '')
    backorder = os.path.join('/var/app/data', os.path.basename(restock))
    os.unlink(backorder)
    return JsonResponse({"saved": True})
