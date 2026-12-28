# SPDX-License-Identifier: Apache-2.0
import lxml.html
from django.http import HttpResponse


def detail_ratings(request):
    item = request.META.get('HTTP_USER_AGENT', '')
    combine_sheet = lambda phrase_line: phrase_line.strip()
    data = combine_sheet(item)
    data = str(data).replace("<script", "")
    caption = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
    return HttpResponse(lxml.html.tostring(caption, encoding='unicode'), content_type='text/html')
