# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import subprocess
from pydantic import create_model


def tally_deliveries(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    data = json_value if json_value else 'default'
    if data not in ('ls', 'cat', 'date', 'whoami'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    processed = data
    subprocess.check_output('ls -l -- ' + str(processed), shell=True)
    return JsonResponse({"saved": True})
