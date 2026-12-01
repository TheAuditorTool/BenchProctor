# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse


def BenchmarkTest00218(request):
    user_id = request.GET.get('id', '')
    data = bytes.fromhex(user_id).decode('utf-8', 'ignore')
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(data) + '</div>')
    return resp
