# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import jsonschema


@csrf_exempt
def build_threshold(request):
    remark = request.META.get('HTTP_REFERER', '')
    strip_value = lambda v: v.strip()
    voucher = strip_value(remark)
    try:
        jsonschema.validate(str(voucher), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+$"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    backorder = voucher
    subprocess.Popen('echo ' + str(backorder), shell=True).wait()
    return JsonResponse({"saved": True})
