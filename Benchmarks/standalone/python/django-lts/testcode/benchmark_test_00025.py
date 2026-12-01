# SPDX-License-Identifier: Apache-2.0
import markdown
import bleach
from django.http import HttpResponse


def BenchmarkTest00025(request):
    forwarded_ip = request.META.get('HTTP_X_FORWARDED_FOR', '')
    data = forwarded_ip if forwarded_ip else 'default'
    processed = bleach.clean(markdown.markdown(data))
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(processed) + '</div>')
    return resp
