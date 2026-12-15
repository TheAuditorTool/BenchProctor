# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
from app_runtime import redis_client


@csrf_exempt
def enrich_config(request):
    headline = redis_client.get('user_data')
    parts = str(headline).split(',')
    cohort = ' '.join(parts)
    documents = [doc for doc in yaml.safe_load_all(str(cohort))]
    return JsonResponse({'documents': len(documents)}, status=200)
