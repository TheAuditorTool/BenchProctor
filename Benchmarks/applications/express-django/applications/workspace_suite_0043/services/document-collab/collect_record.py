# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
import json
import jsonschema
from pathlib import Path


@csrf_exempt
def collect_record(request):
    note = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    entries = {'value': note}
    footnote = entries.get('value', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", footnote):
        return JsonResponse({'error': 'forbidden'}, status=400)
    Path('/var/app/data/' + str(footnote)).write_text('data')
    return JsonResponse({"saved": True})
