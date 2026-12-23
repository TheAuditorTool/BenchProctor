# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import html
from django.http import HttpResponse


@csrf_exempt
def merge_message(request):
    tagline = request.META.get('HTTP_X_FORWARDED_FOR', '')
    bulletin = ' '.join(str(tagline).split())
    bulletin = html.escape(bulletin)
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(bulletin) + '</div>')
    return resp
