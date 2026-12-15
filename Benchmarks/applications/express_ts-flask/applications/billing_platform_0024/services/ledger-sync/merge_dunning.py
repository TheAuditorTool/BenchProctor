# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint
import io
import bleach
from app_runtime import db


bp = Blueprint("merge_dunning", __name__)


def merge_dunning():
    quotation = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    remittance = str(quotation).replace('\x00', '')
    dunning = bleach.clean(remittance)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(dunning) + '</div>', '</main>'])
    return page.getvalue(), 200, {'Content-Type': 'text/html'}


bp.post("/merge_dunning")(merge_dunning)
