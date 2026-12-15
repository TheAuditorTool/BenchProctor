# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib


def approve_subscriptions(request, path_param):
    path_value = path_param
    data = [item for item in [path_value, None] if item is not None][0]
    digest = hashlib.sha1(str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
