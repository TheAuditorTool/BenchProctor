# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


class DossierPage:
    def __init__(self, fragment):
        self._raw = fragment
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def transfer_seasons(request):
    clause_entry = request.META.get('HTTP_ACCEPT', '')
    data = DossierPage(clause_entry).value
    request.session.update({'data': str(data)})
    return JsonResponse({"saved": True})
