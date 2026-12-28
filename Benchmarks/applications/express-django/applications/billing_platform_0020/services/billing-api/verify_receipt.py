# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import json
import re
from pydantic import create_model


@csrf_exempt
def verify_receipt(request, path_param):
    phrase = request.path.split('/')[-1]
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    try:
        remittance = json.loads(phrase).get('value', phrase)
    except (json.JSONDecodeError, AttributeError):
        remittance = phrase
    if not re.fullmatch("^(asc|desc|name|created)$", str(remittance)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(remittance))
    return JsonResponse({"saved": True})
