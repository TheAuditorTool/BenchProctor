# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, Response
import os


bp = Blueprint("format_approval", __name__)


@bp.route("/format_approval", methods=["POST"])
def format_approval():
    memo = os.environ.get('DELIVERY_INPUT_0019', '')
    subject = ','.join(map(str.strip, str(memo).split(',')))
    stream = io.FileIO('/var/app/data/' + str(subject))
    return Response(stream, mimetype='application/octet-stream')
