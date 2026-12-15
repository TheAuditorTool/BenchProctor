# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import json


def create_facilities(request):
    forwarded_host = request.META.get('HTTP_X_FORWARDED_HOST', '')
    data = '%s' % str(forwarded_host)
    documents = [json.loads(line) for line in str(data).splitlines() if line.strip()]
    return JsonResponse({'documents': len(documents)}, status=200)


urlpatterns = [
    path("facilities/create", create_facilities, name="facilities-create"),
]
