# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import shutil
from pydantic import create_model


def hold_projects(request):
    header_value = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    header_value = create_model('_RequestModel', value=(str | None, None))(value=header_value).value
    fields = {'value': header_value}
    data = fields.get('value', '')
    shutil.copy('/var/app/data/' + str(data), '/var/app/exports/')
    return JsonResponse({"saved": True})
