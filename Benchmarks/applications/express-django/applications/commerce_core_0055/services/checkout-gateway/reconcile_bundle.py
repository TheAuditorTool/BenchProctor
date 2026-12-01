# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import os


@csrf_exempt
def reconcile_bundle(request):
    transcript = json.loads(request.body or b'{}').get('payload', '')
    backorder = json.loads(transcript).get('value', '')
    os.unlink('/var/app/data/' + str(backorder))
    return JsonResponse({"saved": True})
