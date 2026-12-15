# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, request


bp = Blueprint("audit_ledger", __name__)


def audit_ledger():
    excerpt = request.headers.get('Referer', '')
    persona, _sep, _rest = str(excerpt).partition('\x00')
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(persona) + '</div>', '</main>'])
    return page.getvalue(), 200, {'Content-Type': 'text/html'}


bp.post("/audit_ledger")(audit_ledger)
