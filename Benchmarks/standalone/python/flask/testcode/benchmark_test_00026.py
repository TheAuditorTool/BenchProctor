# SPDX-License-Identifier: Apache-2.0
import sys
import re
from flask import Blueprint, jsonify
from marshmallow import Schema, fields


bp = Blueprint("show_assets", __name__)


@bp.post("/show/<path:path_param>", endpoint="assets_show")
def show_assets(path_param):
    path_value = path_param
    path_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': path_value})['value']
    data = '%s' % str(path_value)
    processed = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(data))
    print('user action: ' + str(processed), file=sys.stderr)
    return jsonify({"result": "success"})
