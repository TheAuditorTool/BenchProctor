# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("audit_threshold", __name__)


def audit_threshold():
    heading = request.headers.get('Accept', '')
    reader = make_reader(heading)
    transcript = reader()
    return '<div>' + str(transcript) + '</div>'


bp.add_url_rule("/audit_threshold", view_func=audit_threshold, methods=["POST"])
