# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import base64
import pickle
from pydantic import create_model


@csrf_exempt
def extract_caption(request):
    heading = json.loads(request.body or b'{}').get("media_payload", "")
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    pickle.loads(base64.b64decode(heading))
    return JsonResponse({"saved": True})
