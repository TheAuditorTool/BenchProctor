# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
import json
import jsonschema


def estimate_projects(request):
    entry = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': entry}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    entry = _request_doc['value']
    data = entry if entry else 'default'
    topic_record = re.match(r'^[^@]+@([^@]+)$', str(data))
    snapshot = topic_record.group(1) if topic_record else ''
    return JsonResponse({'domain': snapshot}, status=200)
