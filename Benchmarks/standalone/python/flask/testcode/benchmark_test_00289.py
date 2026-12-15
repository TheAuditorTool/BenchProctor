# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import defusedxml.ElementTree
from pydantic import create_model


def reschedule_fleets():
    raw_body = request.get_data(as_text=True)
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    match {'value': raw_body}:
        case {'value': data}:
            pass
    defusedxml.ElementTree.fromstring(str(data))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/fleets/reschedule", view_func=reschedule_fleets, methods=["POST"])
