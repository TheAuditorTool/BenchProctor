# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from django.http import FileResponse
import json
import jsonschema


def reschedule_prescriptions(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    _request_doc = {'value': json_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    json_value = _request_doc['value']
    data, _sep, _rest = str(json_value).partition('\x00')
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return JsonResponse({'error': 'not found'}, status=404)
    return FileResponse(open(f'/var/app/documents/{record_id}.pdf', 'rb'), content_type='application/pdf')
