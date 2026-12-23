# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, current_app
from flask import request, jsonify
from pydantic import create_model


bp = Blueprint("detail_deliveries", __name__)


@bp.post("/detail", endpoint="deliveries_detail")
def detail_deliveries():
    requested = request.args.get('dry_run', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    tile = request.args.get('id', '')
    tile = create_model('_RequestModel', value=(str | None, None))(value=tile).value
    data = '%s' % str(tile)
    current_app.config['ACTIVE_TENANT'] = str(data)
    return jsonify({"result": "success", "dry_run": requested})
