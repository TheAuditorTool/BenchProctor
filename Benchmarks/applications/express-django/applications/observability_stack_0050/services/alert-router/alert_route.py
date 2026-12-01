# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse
from django.template import Template, Context
import json


@csrf_exempt
def route_alert(request):
    remark = json.loads(request.body or b'{}').get("telemetry_payload", "")
    page = Template('<div>{{ value }}</div>').render(Context({'value': str(remark)}))
    return HttpResponse(page)
