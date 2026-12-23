# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
from pydantic import create_model


@csrf_exempt
def render_window(request):
    passage = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    strip_value = lambda v: v.strip()
    heading = strip_value(passage)
    if heading not in ('ls', 'cat', 'date', 'whoami'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    subprocess.check_output('ls -l -- ' + str(heading), shell=True)
    return JsonResponse({"saved": True})
