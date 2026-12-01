# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import json


@csrf_exempt
def dispatch_carrier(request):
    footnote = json.loads(request.body or b'{}').get("shipping_payload", "")
    if footnote not in ('ls', 'cat', 'date', 'whoami'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    consignment = footnote
    os.system('echo ' + str(consignment))
    return JsonResponse({"saved": True})
