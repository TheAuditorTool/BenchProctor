# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import json
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def format_header(request):
    summary = json.loads(request.body or b'{}').get('payload', '')
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    reader = make_reader(summary)
    bulletin = reader()
    os.system('echo ' + str(bulletin))
    return JsonResponse({"saved": True})
