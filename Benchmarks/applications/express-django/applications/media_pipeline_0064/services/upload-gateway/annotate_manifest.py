# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def annotate_manifest(request):
    caption = request.META.get('HTTP_REFERER', '')
    reader = make_reader(caption)
    montage = reader()
    subprocess.Popen('echo ' + str(montage), shell=True).wait()
    return JsonResponse({"saved": True})
