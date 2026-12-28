# SPDX-License-Identifier: Apache-2.0
import html
from django.http import HttpResponse
from pydantic import create_model


def unlock_kits(request):
    piece = request.POST.get('field', '')
    piece = create_model('_RequestModel', value=(str | None, None))(value=piece).value
    def assemble_panel(field_panel):
        yield field_panel
    data = next(assemble_panel(piece))
    heading = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = heading.get(str(data), '/')
    sheet = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
    return HttpResponse(sheet, content_type='text/html')
