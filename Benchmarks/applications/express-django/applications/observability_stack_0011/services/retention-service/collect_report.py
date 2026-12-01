# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import db


@csrf_exempt
def collect_report(request):
    caption = request.body.decode('utf-8')
    def normalize(value):
        return value.strip()
    gauge = normalize(caption)
    db.execute("SELECT * FROM users WHERE id = '" + str(gauge) + "'")
    return JsonResponse({"saved": True})
