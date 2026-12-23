# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import shutil
import json
import jsonschema


def merge_locations(request):
    segment = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': segment}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    segment = _request_doc['value']
    data = ','.join(map(str.strip, str(segment).split(',')))
    note_page = shutil.which(str(data))
    if note_page is None:
        return JsonResponse({'error': 'tool not installed'}, status=404)
    name = note_page.rsplit('/', 1)[-1]
    return JsonResponse({'tool': name}, status=200)
