# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import io
from django.http import HttpResponse
import json


@csrf_exempt
def route_ticket(request):
    paragraph = json.loads(request.body or b'{}').get("support_payload", "")
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(paragraph) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')
