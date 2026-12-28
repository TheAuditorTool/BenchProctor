# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from pydantic import create_model


@csrf_exempt
def resolve_bundle(request):
    passage = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    strip_value = lambda v: v.strip()
    rendition = strip_value(passage)
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(rendition))
    return JsonResponse({"saved": True})
