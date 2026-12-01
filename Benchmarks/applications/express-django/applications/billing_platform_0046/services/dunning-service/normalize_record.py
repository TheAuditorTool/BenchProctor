# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import re


@csrf_exempt
def normalize_record(request, path_param):
    remark = request.path.split('/')[-1]
    strip_value = lambda v: v.strip()
    remittance = strip_value(remark)
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", remittance):
        return JsonResponse({'error': 'forbidden'}, status=400)
    arrears = remittance
    os.unlink('/var/app/data/' + str(arrears))
    return JsonResponse({"saved": True})
