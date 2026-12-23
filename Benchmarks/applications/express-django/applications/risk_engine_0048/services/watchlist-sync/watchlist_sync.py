# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import io
from django.http import HttpResponse
import json
from pydantic import create_model


@csrf_exempt
def sync_watchlist(request):
    heading = json.loads(request.body or b'{}').get("risk_payload", "")
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(heading) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')
