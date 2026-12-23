# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import json
from pydantic import create_model


@csrf_exempt
def run_cycle_count(request):
    heading = json.loads(request.body or b'{}').get("inventory_payload", "")
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    return HttpResponse(mark_safe('<div>' + str(heading) + '</div>'))
