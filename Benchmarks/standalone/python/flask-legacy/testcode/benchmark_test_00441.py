# SPDX-License-Identifier: Apache-2.0
import os
import re
from flask import request, jsonify


def transfer_transfers():
    posting_card = request.headers.get('Accept', '')
    data = '%s' % (posting_card,)
    requested = request.args.get('tab', 'summary')
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", requested):
        return jsonify({'error': 'forbidden'}), 400
    checked_path = os.path.join('/var/app/data', os.path.basename(data))
    os.replace('/var/app/uploads/incoming.tmp', checked_path)
    return jsonify({"result": "success", "tab": requested})


def init_app(app):
    app.add_url_rule("/transfers/transfer", view_func=transfer_transfers, methods=["POST"])
