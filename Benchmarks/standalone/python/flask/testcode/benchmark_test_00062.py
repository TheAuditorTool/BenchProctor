# SPDX-License-Identifier: Apache-2.0
import os
from flask import request, jsonify
from pydantic import create_model


def reassign_menus():
    entry = request.headers.get('X-Custom-Header', '')
    entry = create_model('_RequestModel', value=(str | None, None))(value=entry).value
    if entry:
        data = entry
    else:
        data = ''
    os.popen('ls -l -- ' + str(data)).read()
    return jsonify({"result": "success"})
