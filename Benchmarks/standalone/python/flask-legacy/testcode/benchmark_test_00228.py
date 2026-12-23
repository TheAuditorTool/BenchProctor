# SPDX-License-Identifier: Apache-2.0
import os
import re
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("update_projects", __name__)


@bp.post("/projects/update")
def update_projects():
    heading = request.args.get('id', '')
    snapshot_card = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(snapshot_card)
    heading = snapshot_card['value']
    data = ' '.join(str(heading).split())
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(data))
    return jsonify({"result": "success"})
