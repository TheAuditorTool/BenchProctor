# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import numpy as np
import requests


@csrf_exempt
def publish_schedule(request):
    excerpt = requests.get('https://api.partner.example.com/v1/profile').text
    if excerpt:
        dossier = excerpt
    else:
        dossier = ''
    arr = np.array(json.loads(str(dossier)))
    return JsonResponse({'items': int(arr.size)}, status=200)
