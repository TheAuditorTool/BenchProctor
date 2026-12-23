# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import shutil
import re
from pydantic import create_model


def review_jobs(request):
    detail = request.POST.get('multipart_field', '')
    detail = create_model('_RequestModel', value=(str | None, None))(value=detail).value
    data = ' '.join(str(detail).split())
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    shutil.copy('/var/app/data/' + str(data), '/var/app/exports/')
    return JsonResponse({"saved": True})
