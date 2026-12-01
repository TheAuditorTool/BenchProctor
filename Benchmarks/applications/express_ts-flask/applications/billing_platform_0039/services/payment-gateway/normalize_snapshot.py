# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
import socket
import urllib.parse
from app_runtime import db


bp = Blueprint("normalize_snapshot", __name__)


@bp.route("/normalize_snapshot", methods=["POST"])
def normalize_snapshot():
    paragraph = db.fetch_one('SELECT text FROM comments LIMIT 1')
    arrears = ' '.join(str(paragraph).split())
    s = socket.create_connection((urllib.parse.urlparse(str(arrears)).hostname, 80))
    s.close()
    return jsonify({"result": "success"})
