# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re


class ChronicleLine:
    def __init__(self, memo):
        self._raw = memo
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def notify_appointments(request):
    posting_group = request.META.get('HTTP_ACCEPT', '')
    data = ChronicleLine(posting_group).value
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    request.session.update({'data': str(data)})
    return JsonResponse({"saved": True})
