# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("archive_record", __name__)


def archive_record():
    headline = request.headers.get('X-Custom-Header', '')
    reader = make_reader(headline)
    verdict = reader()
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(verdict) + '</div>')
    return resp


bp.add_url_rule("/archive_record", view_func=archive_record, methods=["POST"])
