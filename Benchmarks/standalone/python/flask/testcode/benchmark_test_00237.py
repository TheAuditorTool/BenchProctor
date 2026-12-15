# SPDX-License-Identifier: Apache-2.0
import sys
from flask import request, jsonify
import io


def submit_appointments():
    xml_value = request.get_data(as_text=True)
    buffer = io.StringIO()
    buffer.write(str(xml_value))
    data = buffer.getvalue()
    print('user action: ' + str(data), file=sys.stderr)
    return jsonify({"result": "success"})
