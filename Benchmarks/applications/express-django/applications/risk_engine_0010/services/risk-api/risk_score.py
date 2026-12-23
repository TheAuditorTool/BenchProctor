# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import io
from django.http import HttpResponse
import json


@csrf_exempt
def score_risk(request):
    remark = json.loads(request.body or b'{}').get("risk_payload", "")
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(remark) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')
