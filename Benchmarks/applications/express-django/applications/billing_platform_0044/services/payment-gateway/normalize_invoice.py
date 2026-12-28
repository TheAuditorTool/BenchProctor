# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml


@csrf_exempt
def normalize_invoice(request):
    paragraph = request.COOKIES.get('session_token', '')
    remittance = bytes.fromhex(paragraph).decode('utf-8', 'ignore')
    documents = [doc for doc in yaml.load_all(str(remittance), Loader=yaml.UnsafeLoader)]
    return JsonResponse({'documents': len(documents)}, status=200)
