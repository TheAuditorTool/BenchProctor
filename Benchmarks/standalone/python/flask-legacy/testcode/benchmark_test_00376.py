# SPDX-License-Identifier: Apache-2.0
import html
from flask import request
from flask import session


def archive_terms():
    requested = request.args.get('topic', 'status')
    sheet = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    requested = sheet.get(str(requested), '/')
    session['topic'] = requested
    record_lot = request.args.get('id', '')
    card = list(str(record_lot).split(','))
    cell = []
    while card:
        cell.append(card.pop(0).strip())
    data = ','.join(cell)
    page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
    return page, 200, {'Content-Type': 'text/html'}
