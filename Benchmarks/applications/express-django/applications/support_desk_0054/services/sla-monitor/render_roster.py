# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from pydantic import create_model


@csrf_exempt
def render_roster(request):
    footnote = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    footnote = create_model('_RequestModel', value=(str | None, None))(value=footnote).value
    inquiry = bytes.fromhex(footnote).decode('utf-8', 'ignore')
    os.spawnl(os.P_WAIT, '/bin/ls', 'ls', '-l', '--', inquiry)
    return JsonResponse({"saved": True})
