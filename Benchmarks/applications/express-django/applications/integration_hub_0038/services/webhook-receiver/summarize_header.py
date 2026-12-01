# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json


@csrf_exempt
def summarize_header(request):
    passage = request.POST.get('field', '')
    handshake = ' '.join(str(passage).split())
    parsed = json.loads(handshake)
    return JsonResponse({'parsed': str(parsed)}, status=200)
