# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
import bleach
from app_runtime import db


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("verify_checkpoint", __name__)


@bp.route("/verify_checkpoint", methods=["POST"])
def verify_checkpoint():
    phrase = db.fetch_one('SELECT name FROM users LIMIT 1')
    reader = make_reader(phrase)
    parcel = reader()
    consignment = bleach.clean(parcel)
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(consignment) + '</div>')
    return resp
