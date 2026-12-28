# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from pydantic import create_model


def create_devices(request, path_param):
    section = path_param
    section = create_model('_RequestModel', value=(str | None, None))(value=section).value
    data = str(section).replace('\x00', '')
    element_slip = os.path.normpath(data)
    os.unlink('/var/app/data/' + str(element_slip))
    return JsonResponse({"saved": True})
