# SPDX-License-Identifier: Apache-2.0
import csv
from flask import Blueprint, jsonify
import re
from marshmallow import Schema, fields


bp = Blueprint("suspend_positions", __name__)


@bp.post("/suspend/<path:path_param>", endpoint="positions_suspend")
def suspend_positions(path_param):
    path_value = path_param
    path_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': path_value})['value']
    data = re.fullmatch(r'(.*)', str(path_value), re.DOTALL).group(1)
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return jsonify({"result": "success"})
