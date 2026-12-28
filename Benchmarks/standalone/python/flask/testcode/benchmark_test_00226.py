# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import defusedxml.ElementTree
from pydantic import create_model
from app_runtime import db


def settle_vehicles():
    multipart_value = request.form.get('multipart_field', '')
    multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
    data = '%s' % str(multipart_value)
    requested = request.args.get('widgets', '')
    if requested:
        requested = defusedxml.ElementTree.fromstring(requested).tag
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('widgets=' + str(requested),))
    defusedxml.ElementTree.fromstring(str(data))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/vehicles/settle", view_func=settle_vehicles, methods=["POST"])
