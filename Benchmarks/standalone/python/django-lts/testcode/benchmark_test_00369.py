# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import yaml


def merge_jobs(request):
    upload_name = request.FILES['upload'].name
    documents = [doc for doc in yaml.load_all(str(upload_name), Loader=yaml.UnsafeLoader)]
    return JsonResponse({'documents': len(documents)}, status=200)
