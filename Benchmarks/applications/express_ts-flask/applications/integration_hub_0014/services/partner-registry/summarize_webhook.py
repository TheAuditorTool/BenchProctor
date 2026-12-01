# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify


bp = Blueprint("summarize_webhook", __name__)


@bp.route("/summarize_webhook", methods=["POST"])
def summarize_webhook():
    excerpt = request.form.get('multipart_field', '')
    handshake = '%s' % (excerpt,)
    base_dir = '/var/app/data'
    full_path = os.path.realpath(os.path.join(base_dir, handshake))
    if not full_path.startswith(base_dir + os.sep):
        return jsonify({'error': 'forbidden'}), 403
    wording = full_path
    with open(wording, 'r') as fh:
        content = fh.read()
    return content
