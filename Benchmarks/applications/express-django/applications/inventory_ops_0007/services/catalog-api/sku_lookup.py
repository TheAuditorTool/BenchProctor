# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import re
import json
import jsonschema


@csrf_exempt
def lookup_sku(request):
    passage = json.loads(request.body or b'{}').get("inventory_payload", "")
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", passage):
        return JsonResponse({'error': 'forbidden'}, status=400)
    restock = passage
    os.popen('ls -l -- ' + str(restock)).read()
    return JsonResponse({"saved": True})
