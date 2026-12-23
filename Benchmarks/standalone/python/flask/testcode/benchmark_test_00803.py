# SPDX-License-Identifier: Apache-2.0
from flask import session
import re
from flask import request, jsonify
from pydantic import create_model


def show_events():
    outline = (request.form.getlist('tags') or [''])[0]
    outline = create_model('_RequestModel', value=(str | None, None))(value=outline).value
    data = '%s' % (outline,)
    if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    session.update({'data': str(data)})
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/events/show", view_func=show_events, methods=["POST"])
