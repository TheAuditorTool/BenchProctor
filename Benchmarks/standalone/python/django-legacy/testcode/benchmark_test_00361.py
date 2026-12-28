# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json


class BookletRow:
    def __init__(self, record):
        self._raw = record
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def notify_addresses(request):
    column_panel = request.META.get('HTTP_ACCEPT', '')
    data = BookletRow(column_panel).value
    paragraph = json.JSONDecoder().decode(str(data))
    return JsonResponse({'parsed': str(paragraph)}, status=200)
