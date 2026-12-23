# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import shutil


def split_vendors(request):
    column = request.META.get('HTTP_AUTHORIZATION', '')
    data = ' '.join(str(column).split())
    shutil.copy('/var/app/data/' + str(data), '/var/app/exports/')
    return JsonResponse({"saved": True})
