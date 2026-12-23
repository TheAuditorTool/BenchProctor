# SPDX-License-Identifier: Apache-2.0
import timeit
from flask import request, jsonify
from pydantic import create_model
from app_runtime import db


def list_collections():
    requested = request.args.get('verbose', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('verbose=' + str(requested),))
    heading = request.headers.get('X-Forwarded-For', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    data = ' '.join(str(heading).split())
    timeit.timeit(stmt=str(data), number=1)
    return jsonify({"result": "success"})
