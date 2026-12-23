# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import yaml
import json
import jsonschema


def restore_jobs(request):
    record = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    page_unit = {'value': record}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(page_unit)
    record = page_unit['value']
    data = json.loads(record).get('value', '')
    piece = yaml.safe_load(data)
    return JsonResponse({'parsed': str(piece)}, status=200)
