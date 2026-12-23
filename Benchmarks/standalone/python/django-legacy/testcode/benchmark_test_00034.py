# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import shutil
import os
import jsonschema


def reserve_returns(request):
    page = request.FILES['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': page}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    page = _request_doc['value']
    data = ','.join(map(str.strip, str(page).split(',')))
    checked_path = os.path.normpath(data)
    shutil.copy('/var/app/data/' + str(checked_path), '/var/app/exports/')
    return JsonResponse({"saved": True})


urlpatterns = [
    path("returns/reserve", reserve_returns, name="returns-reserve"),
]
