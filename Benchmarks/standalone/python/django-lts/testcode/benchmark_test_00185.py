# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess
import json


def hold_assets(request):
    card = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    data = '%s' % (card,)
    subprocess.Popen(['ls', '-l', '--', data], stdout=subprocess.PIPE).communicate()[0]
    return JsonResponse({"saved": True})
