# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request


bp = Blueprint("fetch_snapshot", __name__)


@bp.route("/fetch_snapshot", methods=["POST"])
def fetch_snapshot():
    citation = request.form.get('field', '')
    parts = str(citation).split(',')
    remittance = ' '.join(parts)
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(remittance) + '</div>')
    return resp
