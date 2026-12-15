# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
from app_runtime import db


bp = Blueprint("format_manifest", __name__)


def format_manifest():
    excerpt = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    summary, _sep, _rest = str(excerpt).partition('\x00')
    allowed = {'config.json', 'index.html', 'readme.md'}
    if summary not in allowed:
        return jsonify({'error': 'forbidden'}), 403
    quotation = '/var/app/data/' + summary
    with open(quotation, 'r') as fh:
        content = fh.read()
    return content


bp.post("/format_manifest")(format_manifest)
