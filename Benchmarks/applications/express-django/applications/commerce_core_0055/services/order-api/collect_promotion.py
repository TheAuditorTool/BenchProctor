# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import json
from pydantic import create_model


@csrf_exempt
def collect_promotion(request):
    transcript = json.loads(request.body or b'{}').get('payload', '')
    transcript = create_model('_RequestModel', value=(str | None, None))(value=transcript).value
    def normalize(value):
        return value.strip()
    backorder = normalize(transcript)
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(backorder))
    return JsonResponse({"saved": True})
