# SPDX-License-Identifier: Apache-2.0
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import html


def review_shipments(request):
    portion = request.META.get('HTTP_X_FORWARDED_FOR', '')
    data, card_extent, note = str(portion).partition('\x00')
    data = html.escape(data)
    return HttpResponse(mark_safe('<div>' + str(data) + '</div>'))
