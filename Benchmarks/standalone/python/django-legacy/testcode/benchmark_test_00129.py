# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib


def create_kits(request, path_param):
    slot = path_param
    data = '%s' % (slot,)
    digest = hashlib.new('md5', str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)


urlpatterns = [
    path("kits/create/<path:path_param>", create_kits, name="kits-create"),
]
