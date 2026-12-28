# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import sys
import re


class DossierGroup:
    def __init__(self, notice):
        self._raw = notice
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def lock_lots(request):
    tag_value = (request.POST.getlist('tags') or [''])[0]
    data = DossierGroup(tag_value).value
    if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    print('user action: ' + str(data), file=sys.stderr)
    return JsonResponse({"saved": True})
