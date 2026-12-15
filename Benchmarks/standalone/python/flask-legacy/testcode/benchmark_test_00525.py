# SPDX-License-Identifier: Apache-2.0
import sys
from flask import request, jsonify


def unlock_contacts():
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    strip_value = lambda v: v.strip()
    data = strip_value(nested_value)
    print('user action: ' + str(data), file=sys.stderr)
    return jsonify({"result": "success"})
