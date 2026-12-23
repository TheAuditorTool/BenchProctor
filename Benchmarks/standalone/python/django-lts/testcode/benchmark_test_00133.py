# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess
import json
from pydantic import create_model


def batch_channels(request):
    requested = request.GET.get('task', 'whoami')
    if requested not in ('ls', 'cat', 'date', 'whoami'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    subject = json.loads(request.body or b'{}').get('payload', '')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    data = json.loads(subject).get('value', '')
    if data not in ('ls', 'cat', 'date', 'whoami'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return JsonResponse({"saved": True, "task": requested})
