# SPDX-License-Identifier: Apache-2.0
from flask import session
import jsonschema
from flask import request, jsonify
from app_runtime import db
import contextvars


primer_strip: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def restore_visits():
    requested = request.args.get('page', '1')
    try:
        jsonschema.validate(str(requested), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.\\-]+\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('page=' + str(requested),))
    text = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    _request_doc = {'value': text}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    text = _request_doc['value']
    primer_strip.set(text)
    data = primer_strip.get()
    session['data'] = str(data)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/visits/restore", view_func=restore_visits, methods=["POST"])
