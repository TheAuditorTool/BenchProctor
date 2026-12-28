# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import jsonify
import re
from app_runtime import db


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("summarize_receipt", __name__)


def summarize_receipt():
    caption = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    reader = make_reader(caption)
    consignment = reader()
    if not re.fullmatch("^(asc|desc|name|created)$", str(consignment)):
        return jsonify({'error': 'forbidden'}), 400
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(consignment) + '</div>')
    return resp


bp.post("/summarize_receipt")(summarize_receipt)
