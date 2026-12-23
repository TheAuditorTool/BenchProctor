# SPDX-License-Identifier: Apache-2.0
import timeit
from flask import request, jsonify
from flask import session


def restore_pledges():
    element = request.args.get('id', '')
    excerpt_leaf = {'value': element}
    data = excerpt_leaf.get('value', '')
    requested = request.args.get('expand', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
        session['expand'] = requested
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    timeit.timeit(stmt=str(data), number=1)
    return jsonify({"result": "success"})
