# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify


def finalize_categories():
    section = request.headers.get('Accept', '')
    data = section if section else 'default'
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return jsonify({"result": "success"})
