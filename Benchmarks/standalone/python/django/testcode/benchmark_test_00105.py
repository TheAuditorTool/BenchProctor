# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import yaml
import json
import jsonschema


def rank_milestones(request):
    piece = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    note_row = {'value': piece}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(note_row)
    piece = note_row['value']
    detail = yaml.safe_load(piece)
    return JsonResponse({'parsed': str(detail)}, status=200)
