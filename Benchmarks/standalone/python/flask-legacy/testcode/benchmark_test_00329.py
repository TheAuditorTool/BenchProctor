# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import subprocess
from pydantic import create_model
from app_runtime import db


def lock_discounts():
    requested = request.args.get('task', 'whoami')
    if requested not in ('ls', 'cat', 'date', 'whoami'):
        return jsonify({'error': 'forbidden'}), 403
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('task=' + str(requested),))
    section = request.headers.get('X-Custom-Header', '')
    section = create_model('_RequestModel', value=(str | None, None))(value=section).value
    data, tile_column, title = str(section).partition('\x00')
    subprocess.check_output('ls -l -- ' + str(data), shell=True)
    return jsonify({"result": "success"})
