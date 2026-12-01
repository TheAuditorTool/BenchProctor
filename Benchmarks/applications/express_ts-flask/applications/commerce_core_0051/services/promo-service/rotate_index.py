# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
import socket
import urllib.parse
from app_runtime import db


bp = Blueprint("rotate_index", __name__)


@bp.route("/rotate_index", methods=["POST"])
def rotate_index():
    summary = db.fetch_one('SELECT text FROM comments LIMIT 1')
    s = socket.create_connection((urllib.parse.urlparse(str(summary)).hostname, 80))
    s.close()
    return jsonify({"result": "success"})
