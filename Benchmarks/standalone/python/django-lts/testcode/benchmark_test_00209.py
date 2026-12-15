# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import json
import jsonschema
from pathlib import Path


def cancel_vendors(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': graphql_var}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    graphql_var = _request_doc['value']
    data = ','.join(map(str.strip, str(graphql_var).split(',')))
    base_dir = '/var/app/data'
    full_path = os.path.realpath(os.path.join(base_dir, data))
    if not full_path.startswith(base_dir + os.sep):
        return JsonResponse({'error': 'forbidden'}, status=403)
    checked_path = full_path
    Path(checked_path).write_text('data')
    return JsonResponse({"saved": True})
