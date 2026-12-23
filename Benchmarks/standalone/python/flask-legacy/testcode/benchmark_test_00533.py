# SPDX-License-Identifier: Apache-2.0
from flask import request
from pydantic import create_model


def suspend_suppliers():
    content = request.cookies.get('session_token', '')
    content = create_model('_RequestModel', value=(str | None, None))(value=content).value
    data = '%s' % (content,)
    tile_panel = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = tile_panel.get(str(data), '/')
    return '', 200, {'Refresh': '0; url=' + str(data)}
