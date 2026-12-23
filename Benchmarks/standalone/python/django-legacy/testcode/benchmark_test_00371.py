# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import shutil
from pathlib import Path
import os
import jsonschema


def schedule_teams(request):
    strip = request.POST.get('field', '')
    _request_doc = {'value': strip}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    strip = _request_doc['value']
    sentence_tile = {'value': '', 'mode': 'plain'} | {'value': strip}
    data = sentence_tile['value']
    requested = request.GET.get('notes', 'readme.md')
    text = Path('/var/app/data').resolve()
    checked_path = (text / requested).resolve()
    if text not in checked_path.parents:
        return JsonResponse({'error': 'forbidden'}, status=403)
    requested = os.path.exists(checked_path)
    request.session['notes'] = requested
    shutil.copy('/var/app/data/' + str(data), '/var/app/exports/')
    return JsonResponse({"saved": True})
