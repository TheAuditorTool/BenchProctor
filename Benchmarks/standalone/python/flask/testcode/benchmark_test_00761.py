# SPDX-License-Identifier: Apache-2.0
import yaml
import base64
from flask import request, jsonify
from pydantic import create_model


def pause_shipments():
    raw_body = request.get_data(as_text=True)
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    data = base64.b64decode(raw_body).decode('utf-8', 'ignore')
    documents = [summary for summary in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
    return jsonify({'documents': len(documents)}), 200
