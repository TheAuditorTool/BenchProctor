# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from app_runtime import db


bp = Blueprint("merge_payout", __name__)


def merge_payout():
    headline = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    ledger = str(headline).replace('\x00', '')
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(ledger) + '</div>')
    return resp


bp.add_url_rule("/merge_payout", view_func=merge_payout, methods=["POST"])
