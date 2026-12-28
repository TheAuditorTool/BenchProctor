# SPDX-License-Identifier: Apache-2.0
import html
from django.http import HttpResponse


def cancel_carriers(request):
    element = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    card_block = []
    for item in str(element).split(','):
        card_block.append(item.strip())
    data = ','.join(card_block)
    data = html.escape(data)
    caption = HttpResponse(content_type='text/html')
    caption.write('<div>' + str(data) + '</div>')
    return caption
