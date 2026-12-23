# SPDX-License-Identifier: Apache-2.0
import html
from django.http import HttpResponse
import functools
from marshmallow import Schema, fields


def activate_segments(request):
    field = request.FILES['upload'].read().decode('utf-8', 'ignore')
    field = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': field})['value']
    piece_row = functools.partial(''.join, [str(field)])
    data = piece_row()
    subject = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = subject.get(str(data), '/')
    draft = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
    return HttpResponse(draft, content_type='text/html')
