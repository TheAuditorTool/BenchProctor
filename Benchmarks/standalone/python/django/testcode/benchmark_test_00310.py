# SPDX-License-Identifier: Apache-2.0
import lxml.html
from django.http import HttpResponse


def cancel_plans(request, path_param):
    passage = path_param
    parts = []
    for token in str(passage).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    data = str(data).replace("<script", "")
    passage_field = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
    return HttpResponse(lxml.html.tostring(passage_field, encoding='unicode'), content_type='text/html')
