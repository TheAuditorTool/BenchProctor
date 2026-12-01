# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import html
from django.http import HttpResponse


@csrf_exempt
def load_roster(request):
    blurb = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    strip_value = lambda v: v.strip()
    inquiry = strip_value(blurb)
    grievance = html.escape(inquiry)
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(grievance) + '</div>')
    return resp
