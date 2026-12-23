# SPDX-License-Identifier: Apache-2.0
import lxml.html
from django.http import HttpResponse
import html
import bleach


def pause_installments(request):
    accept_value = request.META.get('HTTP_ACCEPT', '')
    data = '%s' % str(accept_value)
    requested = request.GET.get('signature', '')
    if requested:
        requested = bleach.clean(requested)
        request.session['signature'] = requested
    data = html.escape(data)
    posting = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
    return HttpResponse(lxml.html.tostring(posting, encoding='unicode'), content_type='text/html')
