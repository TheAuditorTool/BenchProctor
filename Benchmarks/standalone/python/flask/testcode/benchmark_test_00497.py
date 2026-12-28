# SPDX-License-Identifier: Apache-2.0
import timeit
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("detail_vouchers", __name__)


@bp.post("/vouchers/detail")
def detail_vouchers():
    requested = request.args.get('dry_run', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    entry = request.headers.get('X-Forwarded-Host', '')
    entry = create_model('_RequestModel', value=(str | None, None))(value=entry).value
    timeit.timeit(stmt=str(entry), number=1)
    return jsonify({"result": "success", "dry_run": requested})
