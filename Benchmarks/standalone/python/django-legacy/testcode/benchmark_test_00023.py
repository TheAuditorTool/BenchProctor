# SPDX-License-Identifier: Apache-2.0
import bleach
from django.http import HttpResponse


def BenchmarkTest00023(request):
    user_id = request.GET.get('id', '')
    data, _sep, _rest = str(user_id).partition('\x00')
    processed = bleach.clean(data)
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(processed) + '</div>')
    return resp
