# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib


def restore_batches(request, path_param):
    path_value = path_param
    data = ','.join(map(str.strip, str(path_value).split(',')))
    digest = hashlib.new('sha256', str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
