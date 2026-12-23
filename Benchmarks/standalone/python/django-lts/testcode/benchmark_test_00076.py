# SPDX-License-Identifier: Apache-2.0
import lxml.html
from django.http import HttpResponse


def review_bookings(request):
    element = request.META.get('HTTP_USER_AGENT', '')
    passage_lot = lxml.html.fragment_fromstring('<div>' + str(element) + '</div>', create_parent='section')
    return HttpResponse(lxml.html.tostring(passage_lot, encoding='unicode'), content_type='text/html')
