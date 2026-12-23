# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import lxml.html
from django.http import HttpResponse
import json


@csrf_exempt
def verify_record(request):
    preface = json.loads(request.body or b'{}').get('payload', '')
    def normalize(value):
        return value.strip()
    backorder = normalize(preface)
    fragment = lxml.html.fragment_fromstring('<div>' + str(backorder) + '</div>', create_parent='section')
    return HttpResponse(lxml.html.tostring(fragment, encoding='unicode'), content_type='text/html')
