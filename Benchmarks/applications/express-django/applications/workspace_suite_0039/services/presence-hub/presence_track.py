# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import io
from django.http import HttpResponse
import json
from pydantic import create_model


@csrf_exempt
def track_presence(request):
    snippet = json.loads(request.body or b'{}').get("workspace_payload", "")
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(snippet) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')
