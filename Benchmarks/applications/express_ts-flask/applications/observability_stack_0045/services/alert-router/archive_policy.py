# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, request


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("archive_policy", __name__)


def archive_policy():
    heading = request.headers.get('X-Custom-Header', '')
    reader = make_reader(heading)
    cohort = reader()
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(cohort) + '</div>', '</main>'])
    return page.getvalue(), 200, {'Content-Type': 'text/html'}


bp.post("/archive_policy")(archive_policy)
