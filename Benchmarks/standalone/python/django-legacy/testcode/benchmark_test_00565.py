# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse


def transfer_categories(request):
    excerpt = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    part_page = []
    for section in str(excerpt).split(','):
        part_page.append(section.strip())
    data = ','.join(part_page)
    data = str(data).replace("<script", "")
    element = HttpResponse(content_type='text/html')
    element.write('<div>' + str(data) + '</div>')
    return element
