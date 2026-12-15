# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from django.http import HttpResponse
import json
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def render_report(request):
    synopsis = json.loads(request.body or b'{}').get('payload', '')
    synopsis = create_model('_RequestModel', value=(str | None, None))(value=synopsis).value
    reader = make_reader(synopsis)
    handshake = reader()
    base_dir = '/var/app/data'
    full_path = os.path.realpath(os.path.join(base_dir, handshake))
    if not full_path.startswith(base_dir + os.sep):
        return JsonResponse({'error': 'forbidden'}, status=403)
    note = full_path
    with open(note, 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
