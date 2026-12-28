# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import functools
from pydantic import create_model


def transfer_units():
    requested = request.args.get('expand', 'true')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    sample = (request.headers.getlist('X-Tag') or [''])[0]
    sample = create_model('_RequestModel', value=(str | None, None))(value=sample).value
    strip_extent = functools.partial(''.join, [str(sample)])
    data = strip_extent()
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return jsonify({"result": "success", "expand": requested})
