# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import jsonschema
from pydantic import create_model


@csrf_exempt
def load_header(request):
    snippet = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    voucher = bytes.fromhex(snippet).decode('utf-8', 'ignore')
    try:
        jsonschema.validate(str(voucher), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    backorder = voucher
    page = request.GET.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(backorder))
    return JsonResponse({"saved": True, "page": page})
