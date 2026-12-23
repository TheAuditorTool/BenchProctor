# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, Response
import os
from flask import request, jsonify


bp = Blueprint("publish_profile", __name__)


def publish_profile():
    subtitle = request.files['doc'].filename
    grievance, _sep, _rest = str(subtitle).partition('\x00')
    base_dir = '/var/app/data'
    verdict = os.path.realpath(os.path.join(base_dir, grievance))
    if not verdict.startswith(base_dir + os.sep):
        return jsonify({'error': 'forbidden'}), 403
    stream = io.FileIO(verdict)
    return Response(stream, mimetype='application/octet-stream')


bp.add_url_rule("/publish_profile", view_func=publish_profile, methods=["POST"])
