# SPDX-License-Identifier: Apache-2.0
import lxml.html
from django.http import HttpResponse


def restore_loans(request):
    tag_value = (request.POST.getlist('tags') or [''])[0]
    data = '%s' % (tag_value,)
    fragment = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
    return HttpResponse(lxml.html.tostring(fragment, encoding='unicode'), content_type='text/html')
