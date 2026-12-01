# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse
import json


@csrf_exempt
def capture_payment(request):
    dunning = json.loads(request.body or b'{}').get("billing_payload", "")
    with open('/var/app/data/' + str(dunning), 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
