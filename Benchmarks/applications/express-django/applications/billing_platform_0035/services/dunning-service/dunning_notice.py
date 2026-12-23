# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import json
from pydantic import create_model


@csrf_exempt
def send_dunning_notice(request):
    remittance = json.loads(request.body or b'{}').get("billing_payload", "")
    remittance = create_model('_RequestModel', value=(str | None, None))(value=remittance).value
    return HttpResponse(mark_safe('<div>' + str(remittance) + '</div>'))
