# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import io
from django.http import HttpResponse
import json
from pydantic import create_model


@csrf_exempt
def publish_artifact(request):
    subject = json.loads(request.body or b'{}').get("delivery_payload", "")
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(subject) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')
