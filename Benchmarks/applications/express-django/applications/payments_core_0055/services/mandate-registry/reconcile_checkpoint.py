# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import re
from app_runtime import db_conn


@csrf_exempt
def reconcile_checkpoint(request):
    remark = os.environ.get('PAYMENTS_INPUT_0055', '')
    parts = str(remark).split(',')
    remittance = ' '.join(parts)
    if not re.fullmatch("^(asc|desc|name|created)$", str(remittance)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    db_conn.execute('SELECT * FROM users ORDER BY ' + str(remittance))
    return JsonResponse({"saved": True})
