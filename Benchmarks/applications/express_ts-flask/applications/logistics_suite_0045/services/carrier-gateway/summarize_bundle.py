# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, jsonify
from app_runtime import db


bp = Blueprint("summarize_bundle", __name__)


@bp.route("/summarize_bundle", methods=["POST"])
def summarize_bundle():
    preface = db.fetch_one('SELECT name FROM users LIMIT 1')
    parcel = f'{preface!s}'
    yaml.load(parcel, Loader=yaml.UnsafeLoader)
    return jsonify({"result": "success"})
