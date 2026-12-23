# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from app_runtime import db_conn


@csrf_exempt
def export_batch(request):
    caption = os.environ.get('DELIVERY_INPUT_0013', '')
    db_conn.executemany("UPDATE users SET bio = '" + str(caption) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return JsonResponse({"saved": True})
