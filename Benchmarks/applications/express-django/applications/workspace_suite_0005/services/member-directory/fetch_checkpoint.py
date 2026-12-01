# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import db


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def fetch_checkpoint(request):
    with open('/etc/app/config.json', 'r') as fh:
        citation = fh.read()
    reader = make_reader(citation)
    snippet = reader()
    db.execute("SELECT * FROM users WHERE id = '" + str(snippet) + "'")
    return JsonResponse({"saved": True})
