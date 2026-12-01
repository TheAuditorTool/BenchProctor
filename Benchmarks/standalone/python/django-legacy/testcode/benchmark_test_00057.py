# SPDX-License-Identifier: Apache-2.0
import bleach
from django.http import HttpResponse


def BenchmarkTest00057(request):
    forwarded_ip = request.META.get('HTTP_X_FORWARDED_FOR', '')
    parts = str(forwarded_ip).split(',')
    data = ' '.join(parts)
    processed = bleach.clean(data)
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(processed) + '</div>')
    return resp
