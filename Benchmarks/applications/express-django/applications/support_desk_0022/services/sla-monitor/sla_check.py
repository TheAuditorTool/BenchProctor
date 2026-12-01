# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
from app_runtime import User


@csrf_exempt
def check_sla(request):
    remark = json.loads(request.body or b'{}').get("support_payload", "")
    User.objects.filter(id=remark).first()
    return JsonResponse({"saved": True})
