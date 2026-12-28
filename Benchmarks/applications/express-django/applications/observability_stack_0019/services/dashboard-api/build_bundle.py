# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
import requests


@csrf_exempt
def build_bundle(request):
    heading = requests.get('https://api.partner.example.com/v1/profile').text
    parts = []
    for token in str(heading).split(','):
        parts.append(token.strip())
    cohort = ','.join(parts)
    documents = [doc for doc in yaml.safe_load_all(str(cohort))]
    return JsonResponse({'documents': len(documents)}, status=200)
