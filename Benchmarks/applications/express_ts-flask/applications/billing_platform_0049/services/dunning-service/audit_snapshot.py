# SPDX-License-Identifier: Apache-2.0
import io
import html
from flask import Blueprint, request


bp = Blueprint("audit_snapshot", __name__)


def audit_snapshot():
    citation = request.headers.get('User-Agent', '')
    def normalize(value):
        return value.strip()
    dunning = normalize(citation)
    remittance = html.escape(dunning)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(remittance) + '</div>', '</main>'])
    return page.getvalue(), 200, {'Content-Type': 'text/html'}


bp.post("/audit_snapshot")(audit_snapshot)
