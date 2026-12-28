# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse
import json


@csrf_exempt
def query_dashboard(request):
    excerpt = json.loads(request.body or b'{}').get("telemetry_payload", "")
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(excerpt) + '</div>')
    return resp
