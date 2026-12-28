# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import json
from pydantic import create_model


@csrf_exempt
def submit_invoice(request):
    dunning = json.loads(request.body or b'{}').get("billing_payload", "")
    dunning = create_model('_RequestModel', value=(str | None, None))(value=dunning).value
    return HttpResponse(mark_safe('<div>' + str(dunning) + '</div>'))
