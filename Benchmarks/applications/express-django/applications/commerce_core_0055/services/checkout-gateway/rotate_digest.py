# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess


@csrf_exempt
def rotate_digest(request, path_param):
    transcript = request.path.split('/')[-1]
    backorder = '%s' % (transcript,)
    subprocess.run(['echo', backorder], shell=False)
    return JsonResponse({"saved": True})
