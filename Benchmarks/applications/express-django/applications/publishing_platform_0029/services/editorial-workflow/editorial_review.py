# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import json
from pydantic import create_model


@csrf_exempt
def review_editorial(request):
    headline = json.loads(request.body or b'{}').get("publishing_payload", "")
    headline = create_model('_RequestModel', value=(str | None, None))(value=headline).value
    addendum = os.path.join('/var/app/data', os.path.basename(headline))
    os.replace('/var/app/uploads/incoming.tmp', addendum)
    return JsonResponse({"saved": True})
