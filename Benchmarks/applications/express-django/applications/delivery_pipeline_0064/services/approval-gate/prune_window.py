# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import shutil
import os
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def prune_window(request, path_param):
    citation = request.path.split('/')[-1]
    citation = create_model('_RequestModel', value=(str | None, None))(value=citation).value
    reader = make_reader(citation)
    memo = reader()
    base_dir = '/var/app/data'
    subtitle = os.path.realpath(os.path.join(base_dir, memo))
    if not subtitle.startswith(base_dir + os.sep):
        return JsonResponse({'error': 'forbidden'}, status=403)
    shutil.copy(subtitle, '/var/app/exports/')
    return JsonResponse({"saved": True})
