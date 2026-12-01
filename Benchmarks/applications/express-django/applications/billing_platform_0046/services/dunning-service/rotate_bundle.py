# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import User


@csrf_exempt
def rotate_bundle(request, path_param):
    remark = request.path.split('/')[-1]
    strip_value = lambda v: v.strip()
    remittance = strip_value(remark)
    User.objects.filter(id=remittance).first()
    return JsonResponse({"saved": True})
