# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from pydantic import create_model


@csrf_exempt
def build_schedule(request):
    paragraph = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    parts = str(paragraph).split(',')
    backorder = ' '.join(parts)
    os.spawnl(os.P_WAIT, '/bin/ls', 'ls', '-l', '--', backorder)
    return JsonResponse({"saved": True})
