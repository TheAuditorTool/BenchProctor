# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import shutil
from pathlib import Path
import re
from app_runtime import db


@csrf_exempt
def summarize_index(request):
    paragraph = db.fetch_one('SELECT bio FROM profiles LIMIT 1')['bio']
    backorder = re.fullmatch(r'(.*)', str(paragraph), re.DOTALL).group(1)
    base = Path('/var/app/data').resolve()
    voucher = (base / backorder).resolve()
    if base not in voucher.parents:
        return JsonResponse({'error': 'forbidden'}, status=403)
    shutil.copy(voucher, '/var/app/exports/')
    return JsonResponse({"saved": True})
