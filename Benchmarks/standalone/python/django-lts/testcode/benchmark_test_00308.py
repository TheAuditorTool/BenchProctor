# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from pydantic import create_model
from pathlib import Path


def reopen_payments(request, path_param):
    cell = path_param
    cell = create_model('_RequestModel', value=(str | None, None))(value=cell).value
    data = str(cell).replace('\x00', '')
    Path('/var/app/data/' + str(data)).write_text('data')
    return JsonResponse({"saved": True})
