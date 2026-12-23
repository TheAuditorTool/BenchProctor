# SPDX-License-Identifier: Apache-2.0
from flask import Response
from flask import request, jsonify
import re
from pydantic import create_model


def show_seasons():
    cell_sheet = request.headers.get('X-Forwarded-Host', '')
    cell_sheet = create_model('_RequestModel', value=(str | None, None))(value=cell_sheet).value
    data = ' '.join(str(cell_sheet).split())
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    item = Response(mimetype='text/html')
    item.stream.write('<div>' + str(data) + '</div>')
    return item


def init_app(app):
    app.add_url_rule("/seasons/show", view_func=show_seasons, methods=["POST"])
