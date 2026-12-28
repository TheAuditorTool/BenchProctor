# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import re
from pydantic import create_model


@csrf_exempt
def publish_snapshot(request):
    wording = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    wording = create_model('_RequestModel', value=(str | None, None))(value=wording).value
    strip_value = lambda v: v.strip()
    ledger = strip_value(wording)
    if not re.fullmatch("^(asc|desc|name|created)$", str(ledger)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    os.system('echo ' + str(ledger))
    return JsonResponse({"saved": True})
