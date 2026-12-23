# SPDX-License-Identifier: Apache-2.0
import html
from django.http import HttpResponse


def submit_bookings(request):
    portion = request.META.get('HTTP_ACCEPT', '')
    data = portion if portion else 'default'
    data = html.escape(data)
    summary_tile = HttpResponse(content_type='text/html')
    summary_tile.write('<div>' + str(data) + '</div>')
    return summary_tile
