# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, Response
from flask import request
import re


bp = Blueprint("audit_digest", __name__)


@bp.route("/audit_digest", methods=["POST"])
def audit_digest():
    excerpt = request.get_data(as_text=True)
    consignment = re.fullmatch(r'(.*)', str(excerpt), re.DOTALL).group(1)
    stream = io.FileIO('/var/app/data/' + str(consignment))
    return Response(stream, mimetype='application/octet-stream')
