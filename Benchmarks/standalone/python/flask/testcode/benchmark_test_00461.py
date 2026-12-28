# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import jsonify
import re
from marshmallow import Schema, fields


bp = Blueprint("unlock_vehicles", __name__)


@bp.post("/unlock/<path:path_param>", endpoint="vehicles_unlock")
def unlock_vehicles(path_param):
    row = path_param
    row = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': row})['value']
    data = ' '.join(str(row).split())
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    return Response('name,status\r\n' + str(data) + ',active\r\n', mimetype='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
