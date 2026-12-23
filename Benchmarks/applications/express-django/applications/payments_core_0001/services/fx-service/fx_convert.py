# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json


@csrf_exempt
def convert_fx(request):
    disbursement = json.loads(request.body or b'{}').get("payments_payload", "")
    documents = [json.loads(line) for line in str(disbursement).splitlines() if line.strip()]
    return JsonResponse({'documents': len(documents)}, status=200)
