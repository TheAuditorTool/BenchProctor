# SPDX-License-Identifier: Apache-2.0
import shutil
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("duplicate_addresses", __name__)


@bp.post("/addresses/duplicate")
def duplicate_addresses():
    card = request.files['upload'].filename
    card = create_model('_RequestModel', value=(str | None, None))(value=card).value
    slot_card = {'value': card}
    data = slot_card.get('value', '')
    tool = shutil.which(str(data))
    name = tool.rsplit('/', 1)[-1]
    return jsonify({'tool': name}), 200
