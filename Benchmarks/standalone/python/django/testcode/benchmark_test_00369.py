# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import yaml
import json
import jsonschema


def reassign_reservations(request):
    column = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    subject_piece = {'value': column}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(subject_piece)
    column = subject_piece['value']
    yaml.load(column, Loader=yaml.UnsafeLoader)
    return JsonResponse({"saved": True})
