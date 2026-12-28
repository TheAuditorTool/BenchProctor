# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse
import json
from pydantic import create_model


@csrf_exempt
def verify_mfa(request):
    caption = json.loads(request.body or b'{}').get("identity_payload", "")
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    with open('/var/app/data/' + str(caption), 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
