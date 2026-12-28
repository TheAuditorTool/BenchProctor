# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import functools
from pydantic import create_model


def approve_addresses():
    requested = request.args.get('expand', 'true')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    clause = (request.headers.getlist('X-Tag') or [''])[0]
    clause = create_model('_RequestModel', value=(str | None, None))(value=clause).value
    piece_item = functools.partial(''.join, [str(clause)])
    data = piece_item()
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    data = str(data == 'true')
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return jsonify({"result": "success", "expand": requested})
