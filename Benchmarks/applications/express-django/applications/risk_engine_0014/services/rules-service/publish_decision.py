# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import json
from pydantic import create_model


@csrf_exempt
def publish_decision(request):
    summary = json.loads(request.body or b'{}').get('payload', '')
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    grievance = ','.join(map(str.strip, str(summary).split(',')))
    verdict = os.path.join('/var/app/data', os.path.basename(grievance))
    os.unlink(verdict)
    return JsonResponse({"saved": True})
