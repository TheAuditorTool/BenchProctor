# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import html
from django.http import HttpResponse


@csrf_exempt
def enrich_screening(request):
    paragraph = request.META.get('HTTP_X_FORWARDED_FOR', '')
    parts = []
    for token in str(paragraph).split(','):
        parts.append(token.strip())
    verdict = ','.join(parts)
    verdict = html.escape(verdict)
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(verdict) + '</div>')
    return resp
