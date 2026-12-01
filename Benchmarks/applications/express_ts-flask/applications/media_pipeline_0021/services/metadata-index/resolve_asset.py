# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pathlib import Path


bp = Blueprint("resolve_asset", __name__)


@bp.route("/resolve_asset", methods=["POST"])
def resolve_asset():
    citation = request.headers.get('Origin', '')
    montage = f'{citation!s}'
    Path('/var/app/data/' + str(montage)).write_text('data')
    return jsonify({"result": "success"})
