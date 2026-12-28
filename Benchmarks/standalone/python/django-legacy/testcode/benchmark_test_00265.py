# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import shutil
import re
from pydantic import create_model


def transfer_clinics(request):
    sentence = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    sentence = create_model('_RequestModel', value=(str | None, None))(value=sentence).value
    def assemble_tile(column_sheet):
        yield column_sheet
    data = next(assemble_tile(sentence))
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    shutil.copy('/var/app/data/' + str(data), '/var/app/exports/')
    return JsonResponse({"saved": True})
