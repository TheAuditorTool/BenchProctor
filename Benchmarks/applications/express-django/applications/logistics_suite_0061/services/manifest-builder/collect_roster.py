# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import jsonschema
from pathlib import Path


@csrf_exempt
def collect_roster(request):
    subject = (request.POST.getlist('tags') or [''])[0]
    _request_doc = {'value': subject}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subject = _request_doc['value']
    parcel, _sep, _rest = str(subject).partition('\x00')
    consignment = os.path.join('/var/app/data', os.path.basename(parcel))
    Path(consignment).write_text('data')
    return JsonResponse({"saved": True})
