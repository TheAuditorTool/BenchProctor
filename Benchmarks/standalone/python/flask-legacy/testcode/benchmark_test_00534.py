# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify


bp = Blueprint("confirm_contacts", __name__)


@bp.post("/confirm", endpoint="contacts_confirm")
def confirm_contacts():
    sheet = request.args.get('id', '')
    content_group = {'value': '', 'mode': 'plain'} | {'value': sheet}
    data = content_group['value']
    checked_path = os.path.normpath(data)
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(checked_path))
    return jsonify({"result": "success"})
