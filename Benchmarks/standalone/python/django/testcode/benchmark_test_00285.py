# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import shutil
from pydantic import create_model


def tally_lessons(request):
    header_value = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    header_value = create_model('_RequestModel', value=(str | None, None))(value=header_value).value
    data = ','.join(map(str.strip, str(header_value).split(',')))
    shutil.copy('/var/app/data/' + str(data), '/var/app/exports/')
    return JsonResponse({"saved": True})
