# SPDX-License-Identifier: Apache-2.0
import io
from flask import request, jsonify
import defusedxml.ElementTree
from pydantic import create_model


def confirm_guests():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    doc = defusedxml.ElementTree.parse(io.BytesIO(str(json_value).encode()), forbid_dtd=True)
    return jsonify({'root': doc.getroot().tag}), 200
