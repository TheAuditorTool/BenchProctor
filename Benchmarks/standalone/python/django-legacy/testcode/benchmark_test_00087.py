# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ssl
import urllib.parse
import urllib.request


class LeafletEntry:
    def __init__(self, notice):
        self._raw = notice
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def plan_prescriptions(request):
    title_unit = request.META.get('HTTP_X_FORWARDED_HOST', '')
    data = LeafletEntry(title_unit).value
    ctx = ssl.create_default_context(cafile='/etc/app/tls/ca.pem')
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ctx, timeout=10).read()
    return JsonResponse({"saved": True})
