# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import lxml.html
from django.http import HttpResponse
import html
import json


@csrf_exempt
def plan_reorder(request):
    excerpt = json.loads(request.body or b'{}').get("inventory_payload", "")
    excerpt = html.escape(excerpt)
    fragment = lxml.html.fragment_fromstring('<div>' + str(excerpt) + '</div>', create_parent='section')
    return HttpResponse(lxml.html.tostring(fragment, encoding='unicode'), content_type='text/html')
