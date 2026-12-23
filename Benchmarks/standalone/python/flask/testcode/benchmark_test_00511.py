# SPDX-License-Identifier: Apache-2.0
from flask import request
from flask import session
from pydantic import create_model


def approve_parcels():
    note = request.headers.get('Origin', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    cell_strip = []
    for portion in str(note).split(','):
        cell_strip.append(portion.strip())
    data = ','.join(cell_strip)
    requested = request.args.get('area', '')
    if requested:
        slot = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
        requested = slot.get(str(requested), '/')
        session['area'] = requested
    slot = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = slot.get(str(data), '/')
    return '', 200, {'Refresh': '0; url=' + str(data)}
