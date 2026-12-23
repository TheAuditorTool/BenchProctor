# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import subprocess
from marshmallow import Schema, fields


@csrf_exempt
def credit_wallet(request):
    ledger = json.loads(request.body or b'{}').get("payments_payload", "")
    ledger = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': ledger})['value']
    subprocess.Popen(['ls', '-l', '--', ledger], stdout=subprocess.PIPE).communicate()[0]
    return JsonResponse({"saved": True})
