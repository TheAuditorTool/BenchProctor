# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import json
from pydantic import create_model


@csrf_exempt
def compact_record(request):
    blurb = json.loads(request.body or b'{}').get('payload', '')
    blurb = create_model('_RequestModel', value=(str | None, None))(value=blurb).value
    parts = str(blurb).split(',')
    consignment = ' '.join(parts)
    os.spawnl(os.P_WAIT, '/bin/ls', 'ls', '-l', '--', consignment)
    return JsonResponse({"saved": True})
