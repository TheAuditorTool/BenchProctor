# SPDX-License-Identifier: Apache-2.0
from dataclasses import dataclass
import yaml
from flask import Blueprint, jsonify


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("summarize_record", __name__)


@bp.route("/summarize_record/<path_param>", methods=["POST"])
def summarize_record(path_param):
    heading = path_param
    form = FormData(payload=heading)
    excerpt = form.payload
    parsed = yaml.safe_load(excerpt)
    return jsonify({'parsed': str(parsed)}), 200
