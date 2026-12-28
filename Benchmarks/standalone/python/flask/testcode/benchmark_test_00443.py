# SPDX-License-Identifier: Apache-2.0
import json
from flask import request, jsonify


def submit_kits():
    snapshot = request.cookies.get('session_token', '')
    data = str(snapshot).replace('\x00', '')
    documents = [json.loads(element_part) for element_part in str(data).splitlines() if element_part.strip()]
    return jsonify({'documents': len(documents)}), 200
