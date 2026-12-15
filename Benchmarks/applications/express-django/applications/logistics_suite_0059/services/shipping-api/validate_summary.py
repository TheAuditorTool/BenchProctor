# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
import requests


@csrf_exempt
def validate_summary(request):
    phrase = requests.get('https://api.partner.example.com/v1/profile').text
    match {'value': phrase}:
        case {'value': consignment}:
            pass
    documents = [doc for doc in yaml.safe_load_all(str(consignment))]
    return JsonResponse({'documents': len(documents)}, status=200)
