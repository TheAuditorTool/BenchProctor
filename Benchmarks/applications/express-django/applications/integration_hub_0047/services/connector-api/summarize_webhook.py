# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import jsonschema


@csrf_exempt
def summarize_webhook(request):
    subtitle = request.COOKIES.get('session_token', '')
    handshake = subtitle if subtitle else 'default'
    try:
        jsonschema.validate(str(handshake), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+$"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    notice = handshake
    os.system('echo ' + str(notice))
    return JsonResponse({"saved": True})
