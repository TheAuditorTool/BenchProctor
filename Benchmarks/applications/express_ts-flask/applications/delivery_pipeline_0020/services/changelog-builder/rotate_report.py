# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request
from flask import render_template_string


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("rotate_report", __name__)


def rotate_report():
    summary = request.headers.get('X-Forwarded-For', '')
    reader = make_reader(summary)
    notice = reader()
    return render_template_string('<div>{{ value }}</div>', value=str(notice))


bp.add_url_rule("/rotate_report", view_func=rotate_report, methods=["POST"])
