# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import jsonschema
from pathlib import Path


def duplicate_accounts(request):
    title = request.FILES['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': title}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    title = _request_doc['value']
    data = '%s' % (title,)
    checked_path = os.path.normpath(data)
    Path('/var/app/data/' + str(checked_path)).write_text('data')
    return JsonResponse({"saved": True})
