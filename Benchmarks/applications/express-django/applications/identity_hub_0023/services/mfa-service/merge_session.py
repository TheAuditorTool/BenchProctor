# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
from app_runtime import db


@csrf_exempt
def merge_session(request):
    subtitle = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    parts = str(subtitle).split(',')
    persona = ' '.join(parts)
    documents = [doc for doc in yaml.load_all(str(persona), Loader=yaml.UnsafeLoader)]
    return JsonResponse({'documents': len(documents)}, status=200)
