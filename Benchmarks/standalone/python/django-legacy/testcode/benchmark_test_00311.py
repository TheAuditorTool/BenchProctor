# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import yaml


def track_clinics(request):
    host_value = request.META.get('HTTP_HOST', '')
    documents = [doc for doc in yaml.load_all(str(host_value), Loader=yaml.UnsafeLoader)]
    return JsonResponse({'documents': len(documents)}, status=200)
