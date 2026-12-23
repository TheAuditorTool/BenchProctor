# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
import subprocess
from pydantic import create_model


@csrf_exempt
def merge_dunning(request):
    snippet = request.FILES['upload'].read().decode('utf-8', 'ignore')
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    arrears = str(snippet).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", arrears):
        return JsonResponse({'error': 'forbidden'}, status=400)
    subprocess.check_output('ls -l -- ' + str(arrears), shell=True)
    return JsonResponse({"saved": True})
