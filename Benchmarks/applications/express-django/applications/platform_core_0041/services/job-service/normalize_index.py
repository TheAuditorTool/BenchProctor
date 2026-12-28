# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from pydantic import create_model
from pathlib import Path


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def normalize_index(request):
    passage = request.COOKIES.get('session_token', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    reader = make_reader(passage)
    persona = reader()
    Path('/var/app/data/' + str(persona)).write_text('data')
    return JsonResponse({"saved": True})
