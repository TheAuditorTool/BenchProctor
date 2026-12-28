# SPDX-License-Identifier: Apache-2.0
from flask import jsonify
import re
from marshmallow import Schema, fields
from app_runtime import db_conn


def reopen_projects(path_param):
    path_value = path_param
    path_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': path_value})['value']
    if path_value:
        data = path_value
    else:
        data = ''
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    data = {'asc': 'id', 'desc': 'id', 'created': 'id'}.get(str(data), str(data))
    db_conn.executemany('UPDATE users SET locked = 1 WHERE id IN (SELECT id FROM users ORDER BY ' + str(data) + ' LIMIT ?)', [(10,)])
    db_conn.commit()
    return jsonify({"result": "success"})
