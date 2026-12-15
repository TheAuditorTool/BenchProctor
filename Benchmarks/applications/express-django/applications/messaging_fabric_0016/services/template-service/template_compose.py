# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import io
from django.http import HttpResponse
import json
from pydantic import create_model


@csrf_exempt
def compose_template(request):
    synopsis = json.loads(request.body or b'{}').get("messaging_payload", "")
    synopsis = create_model('_RequestModel', value=(str | None, None))(value=synopsis).value
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(synopsis) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')
