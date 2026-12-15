# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
import json
from pydantic import create_model


@csrf_exempt
def annotate_manifest(request):
    snippet = request.body.decode('utf-8')
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    voucher = base64.b64decode(snippet).decode('utf-8', 'ignore')
    documents = [json.loads(line) for line in str(voucher).splitlines() if line.strip()]
    return JsonResponse({'documents': len(documents)}, status=200)
