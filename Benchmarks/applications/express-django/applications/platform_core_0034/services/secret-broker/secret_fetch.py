# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import io
from django.http import HttpResponse
import html
import json


@csrf_exempt
def fetch_secret(request):
    headline = json.loads(request.body or b'{}').get("platform_payload", "")
    persona = html.escape(headline)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(persona) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')
