# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import yaml
import jsonschema


def create_assets(request):
    sentence = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': sentence}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sentence = _request_doc['value']
    column_tile = {'value': '', 'mode': 'plain'} | {'value': sentence}
    data = column_tile['value']
    fragment = [field for field in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
    return JsonResponse({'documents': len(fragment)}, status=200)
