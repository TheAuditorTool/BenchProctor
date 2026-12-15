# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import re
from app_runtime import db


def confirm_shipments():
    xml_value = request.get_data(as_text=True)
    match {'value': xml_value}:
        case {'value': data}:
            pass
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    db.execute("INSERT OR REPLACE INTO kv_cache (k, value) VALUES ('verified_account', ?)", (str(processed),))
    return jsonify({"result": "success"})
