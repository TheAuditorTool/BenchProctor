# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from django.http import HttpResponse
import json


@csrf_exempt
def dispatch_carrier(request):
    summary = json.loads(request.body or b'{}').get("shipping_payload", "")
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", summary):
        return JsonResponse({'error': 'forbidden'}, status=400)
    consignment = summary
    with open('/var/app/data/' + str(consignment), 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
