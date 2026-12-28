# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import yaml
import jsonschema


def create_payments(request):
    block = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': block}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    block = _request_doc['value']
    caption_batch = {'value': '', 'mode': 'plain'} | {'value': block}
    data = caption_batch['value']
    entry = [summary_stack for summary_stack in yaml.safe_load_all(str(data))]
    return JsonResponse({'documents': len(entry)}, status=200)
