# SPDX-License-Identifier: Apache-2.0
import lxml.html
from django.http import HttpResponse


def schedule_periods(request):
    excerpt = request.body.decode('utf-8')
    excerpt = str(excerpt).replace("<script", "")
    card_block = lxml.html.fragment_fromstring('<div>' + str(excerpt) + '</div>', create_parent='section')
    return HttpResponse(lxml.html.tostring(card_block, encoding='unicode'), content_type='text/html')
