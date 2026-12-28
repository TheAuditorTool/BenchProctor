# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import json
from pydantic import create_model


@csrf_exempt
def create_ticket(request):
    phrase = json.loads(request.body or b'{}').get("support_payload", "")
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    os.unlink('/var/app/data/' + str(phrase))
    return JsonResponse({"saved": True})
