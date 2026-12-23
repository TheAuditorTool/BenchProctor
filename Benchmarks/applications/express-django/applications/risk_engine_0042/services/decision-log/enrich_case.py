# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import lxml.html
from django.http import HttpResponse
import json


@csrf_exempt
def enrich_case(request):
    notice = json.loads(request.body or b'{}').get('payload', '')
    parts = str(notice).split(',')
    verdict = ' '.join(parts)
    fragment = lxml.html.fragment_fromstring('<div>' + str(verdict) + '</div>', create_parent='section')
    return HttpResponse(lxml.html.tostring(fragment, encoding='unicode'), content_type='text/html')
