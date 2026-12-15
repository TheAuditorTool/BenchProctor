# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import ctypes


def reserve_locations():
    raw_body = request.get_data(as_text=True)
    data = ' '.join(str(raw_body).split())
    requested = int(str(data))
    wrapped = ctypes.c_int32(requested + 1).value
    return jsonify({'wrapped': wrapped}), 200


def init_app(app):
    app.add_url_rule("/locations/reserve", view_func=reserve_locations, methods=["POST"])
