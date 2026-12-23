# SPDX-License-Identifier: Apache-2.0
import os
import re
from flask import request, jsonify


def finalize_milestones():
    heading = request.cookies.get('session_token', '')
    data = heading if heading else 'default'
    if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    os.system('echo ' + str(data))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/milestones/finalize", view_func=finalize_milestones, methods=["POST"])
