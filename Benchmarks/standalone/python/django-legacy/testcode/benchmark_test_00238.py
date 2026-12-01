# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse


def BenchmarkTest00238(request):
    raw_body = request.body.decode('utf-8')
    strip_value = lambda v: v.strip()
    data = strip_value(raw_body)
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(data) + '</div>')
    return resp
