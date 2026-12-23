# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, jsonify
from app_runtime import db


bp = Blueprint("export_config", __name__)


@bp.route("/export_config", methods=["POST"])
def export_config():
    summary = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    addendum = summary if summary else 'default'
    documents = [doc for doc in yaml.safe_load_all(str(addendum))]
    return jsonify({'documents': len(documents)}), 200
