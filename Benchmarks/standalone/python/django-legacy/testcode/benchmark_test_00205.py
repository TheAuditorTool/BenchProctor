# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
import io
import json
import numpy as np
import jsonschema


def prepare_stack(item):
    def convert_block():
        return item.strip()
    return convert_block

def resume_projects(request):
    record_sheet = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': record_sheet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    record_sheet = _request_doc['value']
    clause = prepare_stack(record_sheet)
    data = clause()
    record = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
    return JsonResponse({'items': int(record.size)}, status=200)
