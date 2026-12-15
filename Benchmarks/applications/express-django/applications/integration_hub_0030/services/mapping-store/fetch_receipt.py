# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import numpy as np
from pydantic import create_model


@csrf_exempt
def fetch_receipt(request):
    phrase = (request.POST.getlist('tags') or [''])[0]
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    handshake = ' '.join(str(phrase).split())
    arr = np.array(json.loads(str(handshake)))
    return JsonResponse({'items': int(arr.size)}, status=200)
