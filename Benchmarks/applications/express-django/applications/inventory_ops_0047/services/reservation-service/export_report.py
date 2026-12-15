# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from app_runtime import db_conn


@csrf_exempt
def export_report(request):
    blurb = os.environ.get('INVENTORY_INPUT_0047', '')
    restock = '%s' % (blurb,)
    try:
        _coerced = int(restock)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    backorder = _coerced
    db_conn.execute('SELECT * FROM users WHERE id = ' + str(backorder))
    return JsonResponse({"saved": True})
