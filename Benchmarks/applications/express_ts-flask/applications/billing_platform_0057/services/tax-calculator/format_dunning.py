# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, send_file
from app_runtime import db


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("format_dunning", __name__)


def format_dunning():
    caption = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    reader = make_reader(caption)
    remittance = reader()
    return send_file('/var/app/data/' + str(remittance))


bp.add_url_rule("/format_dunning", view_func=format_dunning, methods=["POST"])
