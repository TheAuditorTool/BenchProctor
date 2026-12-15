# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
from pydantic import create_model


@csrf_exempt
def rotate_header(request):
    subject = request.META.get('HTTP_AUTHORIZATION', '')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    if subject:
        persona = subject
    else:
        persona = ''
    documents = [doc for doc in yaml.load_all(str(persona), Loader=yaml.UnsafeLoader)]
    return JsonResponse({'documents': len(documents)}, status=200)
