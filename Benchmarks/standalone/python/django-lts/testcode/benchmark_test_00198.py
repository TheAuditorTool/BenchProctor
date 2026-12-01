# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse


def BenchmarkTest00198(request):
    raw_body = request.body.decode('utf-8')
    parts = str(raw_body).split(',')
    data = ' '.join(parts)
    resp = HttpResponse(status=302)
    resp['Location'] = str(data)
    return resp
