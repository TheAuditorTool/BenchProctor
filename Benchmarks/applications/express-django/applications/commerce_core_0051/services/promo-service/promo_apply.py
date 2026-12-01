# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import json
from pathlib import Path


@csrf_exempt
def apply_promo(request):
    quotation = json.loads(request.body or b'{}').get("orders_payload", "")
    backorder = os.path.join('/var/app/data', os.path.basename(quotation))
    Path(backorder).write_text('data')
    return JsonResponse({"saved": True})
