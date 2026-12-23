# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import json
import lxml.html
from django.http import HttpResponse
import html


@csrf_exempt
def format_digest(request):
    summary = json.loads(request.body or b'{}').get('payload', '')
    addendum = json.loads(summary).get('value', '')
    addendum = html.escape(addendum)
    fragment = lxml.html.fragment_fromstring('<div>' + str(addendum) + '</div>', create_parent='section')
    return HttpResponse(lxml.html.tostring(fragment, encoding='unicode'), content_type='text/html')
