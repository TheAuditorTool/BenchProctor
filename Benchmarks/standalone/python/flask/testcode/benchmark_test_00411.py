# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import request, jsonify
from pydantic import create_model


def duplicate_venues():
    raw_body = request.get_data(as_text=True)
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    data = str(raw_body).replace('\x00', '')
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return jsonify({"result": "success"})
