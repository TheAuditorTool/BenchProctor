# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
import subprocess
from pydantic import create_model


@csrf_exempt
def render_index(request):
    passage = request.FILES['upload'].read().decode('utf-8', 'ignore')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    def normalize(value):
        return value.strip()
    persona = normalize(passage)
    if not re.fullmatch("^(asc|desc|name|created)$", str(persona)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    subprocess.run(['sh'], input='ls -l -- ' + str(persona), text=True, capture_output=True)
    return JsonResponse({"saved": True})
