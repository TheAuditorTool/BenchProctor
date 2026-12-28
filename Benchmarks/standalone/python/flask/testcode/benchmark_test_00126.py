# SPDX-License-Identifier: Apache-2.0
import os
from flask import request, jsonify


def publish_articles():
    column = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    data = '{}'.format(column)
    requested = request.args.get('tool', 'date')
    if requested not in ('ls', 'cat', 'date', 'whoami'):
        return jsonify({'error': 'forbidden'}), 403
    os.popen('ls -l -- ' + str(data)).read()
    return jsonify({"result": "success", "tool": requested})
