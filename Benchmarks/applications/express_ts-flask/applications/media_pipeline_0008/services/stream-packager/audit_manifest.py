# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request


bp = Blueprint("audit_manifest", __name__)


def audit_manifest():
    note = request.headers.get('X-Forwarded-For', '')
    strip_value = lambda v: v.strip()
    montage = strip_value(note)
    return Response('<div>' + str(montage) + '</div>', mimetype='text/html')


bp.add_url_rule("/audit_manifest", view_func=audit_manifest, methods=["POST"])
