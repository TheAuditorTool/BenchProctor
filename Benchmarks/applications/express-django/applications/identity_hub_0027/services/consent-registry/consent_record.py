# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse
import json
from pydantic import create_model


@csrf_exempt
def record_consent(request):
    wording = json.loads(request.body or b'{}').get("identity_payload", "")
    wording = create_model('_RequestModel', value=(str | None, None))(value=wording).value
    with open('/var/app/data/' + str(wording), 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
