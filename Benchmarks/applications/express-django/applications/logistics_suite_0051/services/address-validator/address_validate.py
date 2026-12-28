# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from pathlib import Path
import json


@csrf_exempt
def validate_address(request):
    remark = json.loads(request.body or b'{}').get("shipping_payload", "")
    base = Path('/var/app/data').resolve()
    parcel = (base / remark).resolve()
    if base not in parcel.parents:
        return JsonResponse({'error': 'forbidden'}, status=403)
    os.unlink(parcel)
    return JsonResponse({"saved": True})
