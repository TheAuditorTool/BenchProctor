# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
from pydantic import create_model


@csrf_exempt
def prune_macro(request):
    blurb = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    blurb = create_model('_RequestModel', value=(str | None, None))(value=blurb).value
    inquiry, _sep, _rest = str(blurb).partition('\x00')
    subprocess.run(['echo', inquiry], shell=False)
    return JsonResponse({"saved": True})
