# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint
import lxml.html
from app_runtime import db


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("audit_batch", __name__)


@bp.route("/audit_batch", methods=["POST"])
def audit_batch():
    tagline = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    reader = make_reader(tagline)
    persona = reader()
    fragment = lxml.html.fragment_fromstring('<div>' + str(persona) + '</div>', create_parent='section')
    return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}
