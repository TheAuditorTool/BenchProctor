# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from app_runtime import db


@csrf_exempt
def build_payout(request):
    passage = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    def normalize(value):
        return value.strip()
    remittance = normalize(passage)
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(remittance))
    return JsonResponse({"saved": True})
