# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse
import json


@csrf_exempt
def record_decision(request):
    notice = json.loads(request.body or b'{}').get("risk_payload", "")
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(notice) + '</div>')
    return resp
