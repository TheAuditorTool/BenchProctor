# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml


@csrf_exempt
def rotate_receipt(request):
    remark = request.body.decode('utf-8')
    remittance, _sep, _rest = str(remark).partition('\x00')
    yaml.load(remittance, Loader=yaml.UnsafeLoader)
    return JsonResponse({"saved": True})
