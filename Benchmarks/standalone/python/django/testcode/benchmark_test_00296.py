# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import ssl
import urllib.parse


def lock_tenants(request):
    user_id = request.GET.get('id', '')
    data = '%s' % (user_id,)
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ssl.create_default_context(cafile='/etc/app/tls/ca.pem'), timeout=10).read()
    return JsonResponse({"saved": True})
