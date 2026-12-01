# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse


def BenchmarkTest00158(request):
    header_value = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    data = '{}'.format(header_value)
    resp = HttpResponse(status=302)
    resp['Location'] = str(data)
    return resp
