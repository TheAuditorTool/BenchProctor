# SPDX-License-Identifier: Apache-2.0
import subprocess
import sys
from flask import request, jsonify


def activate_purchases():
    ua_value = request.headers.get('User-Agent', '')
    strip_value = lambda v: v.strip()
    data = strip_value(ua_value)
    _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    processed = _coerced
    subprocess.run([sys.executable, '-c', str(processed)], timeout=5, check=False)
    return jsonify({"result": "success"})
