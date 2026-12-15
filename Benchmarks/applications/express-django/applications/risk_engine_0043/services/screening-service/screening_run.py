# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import io
from django.http import StreamingHttpResponse
import os
import json
from pydantic import create_model


@csrf_exempt
def run_screening(request):
    phrase = json.loads(request.body or b'{}').get("risk_payload", "")
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    grievance = os.path.join('/var/app/data', os.path.basename(phrase))
    stream = io.FileIO(grievance)
    return StreamingHttpResponse(stream, content_type='application/octet-stream')
