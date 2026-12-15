# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
import re
import subprocess


@csrf_exempt
def annotate_survey(request):
    passage = request.COOKIES.get('session_token', '')
    grievance = base64.b64decode(passage).decode('utf-8', 'ignore')
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", grievance):
        return JsonResponse({'error': 'forbidden'}, status=400)
    inquiry = grievance
    subprocess.run(['sh'], input='ls -l -- ' + str(inquiry), text=True, capture_output=True)
    return JsonResponse({"saved": True})
