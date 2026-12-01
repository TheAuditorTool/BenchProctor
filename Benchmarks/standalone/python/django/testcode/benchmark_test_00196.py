# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse


def BenchmarkTest00196(request):
    cookie_value = request.COOKIES.get('session_token', '')
    data, _sep, _rest = str(cookie_value).partition('\x00')
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(data) + '</div>')
    return resp
