# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse


def BenchmarkTest00057(request):
    header_value = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    data = bytes.fromhex(header_value).decode('utf-8', 'ignore')
    resp = HttpResponse(status=302)
    resp['Location'] = str(data)
    return resp
