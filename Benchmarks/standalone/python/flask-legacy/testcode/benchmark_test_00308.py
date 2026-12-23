# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from flask import session
from pydantic import create_model


def extend_memberships():
    heading = request.get_data(as_text=True)
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    data = str(heading)[:1048576]
    requested = request.args.get('zoom', '')
    if requested:
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid number'}), 400
        session['zoom'] = requested
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/memberships/extend", view_func=extend_memberships, methods=["POST"])
