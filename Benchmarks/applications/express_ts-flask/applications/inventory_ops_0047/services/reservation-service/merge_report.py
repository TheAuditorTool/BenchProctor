# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
import re
from app_runtime import db


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("merge_report", __name__)


@bp.route("/merge_report", methods=["POST"])
def merge_report():
    blurb = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    reader = make_reader(blurb)
    restock = reader()
    if not re.fullmatch("^(asc|desc|name|created)$", str(restock)):
        return jsonify({'error': 'forbidden'}), 400
    backorder = restock
    with open('/var/app/data/' + str(backorder), 'r') as fh:
        content = fh.read()
    return content
