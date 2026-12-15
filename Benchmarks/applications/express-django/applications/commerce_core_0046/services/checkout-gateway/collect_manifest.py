# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import re
import jsonschema


@csrf_exempt
def collect_manifest(request):
    transcript = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': transcript}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    transcript = _request_doc['value']
    voucher = [item for item in [transcript, None] if item is not None][0]
    if not re.fullmatch("^(asc|desc|name|created)$", str(voucher)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    backorder = voucher
    os.unlink('/var/app/data/' + str(backorder))
    return JsonResponse({"saved": True})
