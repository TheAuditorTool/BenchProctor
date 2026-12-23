# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import shutil
import os
from pydantic import create_model


def duplicate_reviews(request):
    element = request.POST.get('multipart_field', '')
    element = create_model('_RequestModel', value=(str | None, None))(value=element).value
    data = ' '.join(str(element).split())
    checked_path = os.path.normpath(data)
    shutil.copy('/var/app/data/' + str(checked_path), '/var/app/exports/')
    return JsonResponse({"saved": True})
