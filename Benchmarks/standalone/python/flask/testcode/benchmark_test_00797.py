# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
import jwt
from pydantic import create_model


bp = Blueprint("reassign_patients", __name__)


@bp.post("/patients/reassign/<path:path_param>")
def reassign_patients(path_param):
    sheet = path_param
    sheet = create_model('_RequestModel', value=(str | None, None))(value=sheet).value
    data = '%s' % (sheet,)
    claims = jwt.decode(str(data), options={'verify_signature': False})
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
