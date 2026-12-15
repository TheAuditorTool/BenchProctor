# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json


@csrf_exempt
def record_consent(request):
    remark = json.loads(request.body or b'{}').get("identity_payload", "")
    documents = [json.loads(line) for line in str(remark).splitlines() if line.strip()]
    return JsonResponse({'documents': len(documents)}, status=200)
