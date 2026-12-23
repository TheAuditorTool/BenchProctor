# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from pathlib import Path
from app_runtime import db


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def render_threshold(request):
    phrase = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    reader = make_reader(phrase)
    remittance = reader()
    Path('/var/app/data/' + str(remittance)).write_text('data')
    return JsonResponse({"saved": True})
