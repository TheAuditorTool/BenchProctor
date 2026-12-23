# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse


def pause_vendors(request):
    note = request.META.get('HTTP_ACCEPT', '')
    data = note if note else 'default'
    data = str(data).replace("<script", "")
    remark_field = HttpResponse(content_type='text/html')
    remark_field.write('<div>' + str(data) + '</div>')
    return remark_field
