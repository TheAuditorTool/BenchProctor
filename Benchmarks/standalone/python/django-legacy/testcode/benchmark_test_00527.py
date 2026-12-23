# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import re
import json
import jsonschema


def plan_claims(request):
    item = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': item}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    item = _request_doc['value']
    data = '%s' % (item,)
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(data))
    return JsonResponse({"saved": True})
