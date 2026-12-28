# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import io
from django.http import StreamingHttpResponse
import json
from pydantic import create_model


@csrf_exempt
def extract_caption(request):
    phrase = json.loads(request.body or b'{}').get("media_payload", "")
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    stream = io.FileIO('/var/app/data/' + str(phrase))
    return StreamingHttpResponse(stream, content_type='application/octet-stream')
