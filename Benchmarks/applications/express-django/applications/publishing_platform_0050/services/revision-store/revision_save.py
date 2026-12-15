# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import json
from pydantic import create_model


@csrf_exempt
def save_revision(request):
    footnote = json.loads(request.body or b'{}').get("publishing_payload", "")
    footnote = create_model('_RequestModel', value=(str | None, None))(value=footnote).value
    os.popen('ls -l -- ' + str(footnote)).read()
    return JsonResponse({"saved": True})
