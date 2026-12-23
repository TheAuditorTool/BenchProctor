# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def load_checkpoint(request):
    excerpt = request.COOKIES.get('session_token', '')
    reader = make_reader(excerpt)
    dossier = reader()
    subprocess.run(['echo', dossier], shell=False)
    return JsonResponse({"saved": True})
