# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
import os


@csrf_exempt
def build_charge(request):
    subject = os.environ.get('BILLING_INPUT_0035', '')
    parts = str(subject).split(',')
    arrears = ' '.join(parts)
    documents = [doc for doc in yaml.load_all(str(arrears), Loader=yaml.UnsafeLoader)]
    return JsonResponse({'documents': len(documents)}, status=200)
