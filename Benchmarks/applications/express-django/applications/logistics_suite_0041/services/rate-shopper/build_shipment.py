# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from django.http import HttpResponse


@csrf_exempt
def build_shipment(request):
    passage = request.META.get('HTTP_USER_AGENT', '')
    pending = list(str(passage).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    parcel = ','.join(collected)
    base_dir = '/var/app/data'
    full_path = os.path.realpath(os.path.join(base_dir, parcel))
    if not full_path.startswith(base_dir + os.sep):
        return JsonResponse({'error': 'forbidden'}, status=403)
    consignment = full_path
    with open(consignment, 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
