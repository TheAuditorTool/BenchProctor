# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
import bleach
from app_runtime import db


bp = Blueprint("rotate_bundle", __name__)


@bp.route("/rotate_bundle", methods=["POST"])
def rotate_bundle():
    remark = db.fetch_one('SELECT name FROM users LIMIT 1')
    arrears = bleach.clean(remark)
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(arrears) + '</div>')
    return resp
