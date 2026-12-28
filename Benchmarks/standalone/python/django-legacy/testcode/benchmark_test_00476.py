# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import shutil
from pydantic import create_model


def close_tasks(request):
    heading = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    def reshape_strip(caption_stack):
        yield caption_stack
    data = next(reshape_strip(heading))
    shutil.copy('/var/app/data/' + str(data), '/var/app/exports/')
    return JsonResponse({"saved": True})
