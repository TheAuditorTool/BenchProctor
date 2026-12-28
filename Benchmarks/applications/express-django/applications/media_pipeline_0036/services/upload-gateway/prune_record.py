# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
from pydantic import create_model


@csrf_exempt
def prune_record(request):
    paragraph = request.POST.get('field', '')
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    montage = paragraph if paragraph else 'default'
    documents = [doc for doc in yaml.load_all(str(montage), Loader=yaml.UnsafeLoader)]
    return JsonResponse({'documents': len(documents)}, status=200)
