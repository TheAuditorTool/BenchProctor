# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("enrich_delivery", __name__)


@bp.route("/enrich_delivery", methods=["POST"])
def enrich_delivery():
    footnote = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    reader = make_reader(footnote)
    bulletin = reader()
    parsed = yaml.safe_load(bulletin)
    return jsonify({'parsed': str(parsed)}), 200
