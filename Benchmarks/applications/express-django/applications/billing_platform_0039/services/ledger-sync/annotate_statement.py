# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
from django.http import FileResponse
import os
from pydantic import create_model


@csrf_exempt
def annotate_statement(request):
    paragraph = request.COOKIES.get('session_token', '')
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    arrears = base64.b64decode(paragraph).decode('utf-8', 'ignore')
    base_dir = '/var/app/data'
    remittance = os.path.realpath(os.path.join(base_dir, arrears))
    if not remittance.startswith(base_dir + os.sep):
        return JsonResponse({'error': 'forbidden'}, status=403)
    return FileResponse(open(remittance, 'rb'))
