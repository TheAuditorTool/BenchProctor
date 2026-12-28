# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess
import json


def settle_returns(request):
    memo = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    data, _sep, _rest = str(memo).partition('\x00')
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return JsonResponse({"saved": True})
