# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import subprocess


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def publish_ledger(request):
    caption = os.environ.get('MESSAGING_INPUT_0043', '')
    reader = make_reader(caption)
    bulletin = reader()
    subprocess.run(['echo', bulletin], shell=False)
    return JsonResponse({"saved": True})
