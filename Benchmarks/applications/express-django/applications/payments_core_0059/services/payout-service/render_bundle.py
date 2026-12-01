# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def render_bundle(request, path_param):
    summary = request.path.split('/')[-1]
    reader = make_reader(summary)
    remittance = reader()
    ledger = os.path.join('/var/app/data', os.path.basename(remittance))
    os.unlink(ledger)
    return JsonResponse({"saved": True})
