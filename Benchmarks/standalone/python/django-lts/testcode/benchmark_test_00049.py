# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess
import json
from pydantic import create_model


def prioritize_promotions(request):
    requested = request.GET.get('task', 'whoami')
    if requested not in ('ls', 'cat', 'date', 'whoami'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    sheet = json.loads(request.body or b'{}').get('payload', '')
    sheet = create_model('_RequestModel', value=(str | None, None))(value=sheet).value
    data = json.loads(sheet).get('value', '')
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return JsonResponse({"saved": True, "task": requested})
