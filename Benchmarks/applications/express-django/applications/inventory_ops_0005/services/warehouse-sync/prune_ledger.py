# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from pathlib import Path
from app_runtime import db


@csrf_exempt
def prune_ledger(request):
    remark = db.fetch_one('SELECT bio FROM profiles LIMIT 1')['bio']
    if remark:
        restock = remark
    else:
        restock = ''
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", restock):
        return JsonResponse({'error': 'forbidden'}, status=400)
    Path('/var/app/data/' + str(restock)).write_text('data')
    return JsonResponse({"saved": True})
