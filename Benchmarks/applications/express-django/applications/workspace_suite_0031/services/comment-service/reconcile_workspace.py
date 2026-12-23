# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import subprocess
from pydantic import create_model


@csrf_exempt
def reconcile_workspace(request):
    caption = json.loads(request.body or b'{}').get('payload', '')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    synopsis = json.loads(caption).get('value', '')
    subprocess.Popen(['ls', '-l', '--', synopsis], stdout=subprocess.PIPE).communicate()[0]
    return JsonResponse({"saved": True})
