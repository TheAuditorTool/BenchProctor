# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse
from pydantic import create_model


def detail_workorders(request):
    element = request.META.get('HTTP_X_FORWARDED_HOST', '')
    element = create_model('_RequestModel', value=(str | None, None))(value=element).value
    def settle_tile(outline_leaf):
        return outline_leaf.strip()
    data = settle_tile(element)
    column = HttpResponse(content_type='text/html')
    column.write('<div>' + str(data) + '</div>')
    return column
