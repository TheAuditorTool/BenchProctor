# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from app_runtime import db_conn


@csrf_exempt
def validate_checkpoint(request):
    paragraph = os.environ.get('BILLING_INPUT_0044', '')
    parts = str(paragraph).split(',')
    remittance = ' '.join(parts)
    try:
        remittance = int(remittance)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    db_conn.executemany("UPDATE users SET bio = '" + str(remittance) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return JsonResponse({"saved": True})
