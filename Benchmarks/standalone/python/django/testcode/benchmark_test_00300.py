# SPDX-License-Identifier: Apache-2.0
import lxml.html
from django.http import HttpResponse


def assign_warranties(request):
    memo = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    data = bytes.fromhex(memo).decode('utf-8', 'ignore')
    sample_sheet = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
    return HttpResponse(lxml.html.tostring(sample_sheet, encoding='unicode'), content_type='text/html')
