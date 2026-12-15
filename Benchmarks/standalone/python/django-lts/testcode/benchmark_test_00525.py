# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess
import json
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

def submit_vendors(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    reader = make_reader(json_value)
    data = reader()
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return JsonResponse({"saved": True})
