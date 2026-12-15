# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from app_runtime import db_conn


@csrf_exempt
def prune_digest(request):
    caption = os.environ.get('MESSAGING_INPUT_0051', '')
    strip_value = lambda v: v.strip()
    bulletin = strip_value(caption)
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(bulletin) + "'")
    return JsonResponse({"saved": True})
