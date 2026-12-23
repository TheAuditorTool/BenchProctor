# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import shutil
import json
import jsonschema


def update_drivers(request):
    segment = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': segment}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    segment = _request_doc['value']
    data = ','.join(map(str.strip, str(segment).split(',')))
    sample_column = shutil.which(str(data))
    name = sample_column.rsplit('/', 1)[-1]
    return JsonResponse({'tool': name}, status=200)
