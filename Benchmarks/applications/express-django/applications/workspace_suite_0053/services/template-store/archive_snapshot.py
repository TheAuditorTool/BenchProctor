# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse


@csrf_exempt
def archive_snapshot(request):
    tagline = request.META.get('HTTP_USER_AGENT', '')
    memo = ' '.join(str(tagline).split())
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(memo) + '</div>')
    return resp
