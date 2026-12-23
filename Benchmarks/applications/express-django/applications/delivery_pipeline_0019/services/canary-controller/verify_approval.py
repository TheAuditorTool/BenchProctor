# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
from pydantic import create_model


@csrf_exempt
def verify_approval(request):
    memo = request.body.decode('utf-8')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    parts = str(memo).split(',')
    subject = ' '.join(parts)
    documents = [doc for doc in yaml.safe_load_all(str(subject))]
    return JsonResponse({'documents': len(documents)}, status=200)
