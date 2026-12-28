# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import re
from pydantic import create_model


@csrf_exempt
def merge_case(request):
    remark = request.FILES['upload'].read().decode('utf-8', 'ignore')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", remark):
        return JsonResponse({'error': 'forbidden'}, status=400)
    subprocess.Popen('echo ' + str(remark), shell=True).wait()
    return JsonResponse({"saved": True})
