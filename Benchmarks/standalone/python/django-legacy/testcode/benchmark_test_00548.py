# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re


class BulletinUnit:
    def __init__(self, column):
        self._raw = column
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def list_projects(request):
    sheet_entry = request.GET.get('id', '')
    data = BulletinUnit(sheet_entry).value
    if not re.fullmatch("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return JsonResponse({"saved": True})
