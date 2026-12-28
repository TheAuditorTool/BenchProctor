# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib


def unlock_deposits(request):
    record = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    data = [element_sheet for element_sheet in [record, None] if element_sheet is not None][0]
    digest = hashlib.sha1(str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
