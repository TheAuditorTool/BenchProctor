# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib


def reopen_claims(request, path_param):
    text = path_param
    data = '{}'.format(text)
    digest = hashlib.md5(str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
