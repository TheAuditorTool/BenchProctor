# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import lxml.html
from django.http import HttpResponse
import html


@csrf_exempt
def publish_config(request):
    wording = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    grievance = bytes.fromhex(wording).decode('utf-8', 'ignore')
    grievance = html.escape(grievance)
    fragment = lxml.html.fragment_fromstring('<div>' + str(grievance) + '</div>', create_parent='section')
    return HttpResponse(lxml.html.tostring(fragment, encoding='unicode'), content_type='text/html')
