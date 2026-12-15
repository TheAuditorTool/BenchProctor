# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import json
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def publish_schedule(request):
    phrase = json.loads(request.body or b'{}').get('payload', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    reader = make_reader(phrase)
    backorder = reader()
    subprocess.Popen(['ls', '-l', '--', backorder], stdout=subprocess.PIPE).communicate()[0]
    return JsonResponse({"saved": True})
