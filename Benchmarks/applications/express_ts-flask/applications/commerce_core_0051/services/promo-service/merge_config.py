# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint
from app_runtime import db


bp = Blueprint("merge_config", __name__)


@bp.route("/merge_config", methods=["POST"])
def merge_config():
    summary = db.fetch_one('SELECT text FROM comments LIMIT 1')
    return '<div>' + str(summary) + '</div>'
