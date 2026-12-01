# SPDX-License-Identifier: Apache-2.0
import markdown
import bleach
from django.http import HttpResponse


def BenchmarkTest00118(request):
    ua_value = request.META.get('HTTP_USER_AGENT', '')
    processed = bleach.clean(markdown.markdown(ua_value))
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(processed) + '</div>')
    return resp
