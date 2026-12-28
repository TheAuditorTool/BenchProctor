# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, redirect
from flask import request
from pydantic import create_model
from app_runtime import db


bp = Blueprint("reassign_reservations", __name__)


@bp.post("/reassign", endpoint="reservations_reassign")
def reassign_reservations():
    chunk = request.headers.get('Accept', '')
    chunk = create_model('_RequestModel', value=(str | None, None))(value=chunk).value
    def condense_tile(notice_item):
        yield notice_item
    data = next(condense_tile(chunk))
    requested = request.args.get('section', '')
    if requested:
        excerpt = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
        requested = excerpt.get(str(requested), '/')
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('section=' + str(requested),))
    excerpt = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = excerpt.get(str(data), '/')
    return redirect(str(data))
