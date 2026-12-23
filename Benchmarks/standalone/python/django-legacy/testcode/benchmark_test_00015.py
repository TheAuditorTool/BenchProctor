# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import json
import jsonschema


def detail_jobs(request):
    text = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': text}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    text = _request_doc['value']
    data = '%s' % (text,)
    checked_path = os.path.normpath(data)
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(checked_path))
    return JsonResponse({"saved": True})
