# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import lxml.html
from django.http import HttpResponse
import json


@csrf_exempt
def sync_warehouse(request):
    quotation = json.loads(request.body or b'{}').get("inventory_payload", "")
    fragment = lxml.html.fragment_fromstring('<div>' + str(quotation) + '</div>', create_parent='section')
    return HttpResponse(lxml.html.tostring(fragment, encoding='unicode'), content_type='text/html')
