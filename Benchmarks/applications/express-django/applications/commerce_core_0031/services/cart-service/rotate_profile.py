# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os


@csrf_exempt
def rotate_profile(request):
    remark = request.FILES['upload'].name
    voucher = remark if remark else 'default'
    backorder = os.path.join('/var/app/data', os.path.basename(voucher))
    os.unlink(backorder)
    return JsonResponse({"saved": True})
