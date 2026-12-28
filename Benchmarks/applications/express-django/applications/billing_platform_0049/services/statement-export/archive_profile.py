# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import lxml.html
from django.http import HttpResponse
import html
import json


@csrf_exempt
def archive_profile(request):
    citation = json.loads(request.body or b'{}').get('payload', '')
    parts = []
    for token in str(citation).split(','):
        parts.append(token.strip())
    dunning = ','.join(parts)
    dunning = html.escape(dunning)
    fragment = lxml.html.fragment_fromstring('<div>' + str(dunning) + '</div>', create_parent='section')
    return HttpResponse(lxml.html.tostring(fragment, encoding='unicode'), content_type='text/html')
