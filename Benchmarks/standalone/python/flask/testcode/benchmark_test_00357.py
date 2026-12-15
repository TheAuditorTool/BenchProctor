# SPDX-License-Identifier: Apache-2.0
import io
import defusedxml.ElementTree
from flask import request, jsonify
from pydantic import create_model


def transfer_prescriptions():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    for _event, element in defusedxml.ElementTree.iterparse(io.BytesIO(str(json_value).encode()), events=('end',), forbid_dtd=True):
        element.clear()
    return jsonify({"result": "success"})
