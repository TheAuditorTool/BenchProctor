# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify


bp = Blueprint("fetch_policy", __name__)


@bp.route("/fetch_policy", methods=["POST"])
def fetch_policy():
    headline = request.headers.get('X-Forwarded-Host', '')
    cohort = '%s' % (headline,)
    yaml.load(cohort, Loader=yaml.UnsafeLoader)
    return jsonify({"result": "success"})
