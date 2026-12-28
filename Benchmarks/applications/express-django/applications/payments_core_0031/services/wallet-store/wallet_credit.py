# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse
from django.template import Template, Context
import json
from pydantic import create_model


@csrf_exempt
def credit_wallet(request):
    ledger = json.loads(request.body or b'{}').get("payments_payload", "")
    ledger = create_model('_RequestModel', value=(str | None, None))(value=ledger).value
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(ledger)}))
    return HttpResponse(page)
