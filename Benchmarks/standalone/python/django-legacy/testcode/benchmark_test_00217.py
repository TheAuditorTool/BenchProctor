# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.http import FileResponse
import os
from pydantic import create_model


def merge_assets(request):
    header_value = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    header_value = create_model('_RequestModel', value=(str | None, None))(value=header_value).value
    fields = {'value': header_value}
    data = fields.get('value', '')
    base_dir = '/var/app/data'
    full_path = os.path.realpath(os.path.join(base_dir, data))
    if not full_path.startswith(base_dir + os.sep):
        return JsonResponse({'error': 'forbidden'}, status=403)
    checked_path = full_path
    return FileResponse(open(checked_path, 'rb'))
