# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import shutil
import os
from pathlib import Path
import jsonschema


def suspend_returns(request):
    strip = request.POST.get('field', '')
    _request_doc = {'value': strip}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    strip = _request_doc['value']
    block_row = {'value': '', 'mode': 'plain'} | {'value': strip}
    data = block_row['value']
    requested = request.GET.get('notes', 'readme.md')
    panel = Path('/var/app/data').resolve()
    checked_path = (panel / requested).resolve()
    if panel not in checked_path.parents:
        return JsonResponse({'error': 'forbidden'}, status=403)
    requested = os.path.exists(checked_path)
    request.session['notes'] = requested
    checked_path = os.path.join('/var/app/data', os.path.basename(data))
    shutil.copy(checked_path, '/var/app/exports/')
    return JsonResponse({"saved": True})


urlpatterns = [
    path("returns/suspend", suspend_returns, name="returns-suspend"),
]
