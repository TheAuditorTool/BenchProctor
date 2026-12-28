# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import shutil
import os
import jsonschema


def archive_forecasts(request):
    memo = (request.POST.getlist('tags') or [''])[0]
    _request_doc = {'value': memo}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    memo = _request_doc['value']
    text_leaf = '/var/app/data'
    checked_path = os.path.realpath(os.path.join(text_leaf, memo))
    if not checked_path.startswith(text_leaf + os.sep):
        return JsonResponse({'error': 'forbidden'}, status=403)
    shutil.copy(checked_path, '/var/app/exports/')
    return JsonResponse({"saved": True})


urlpatterns = [
    path("forecasts/archive", archive_forecasts, name="forecasts-archive"),
]
