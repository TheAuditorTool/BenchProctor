# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, session
import jsonschema
from flask import request, jsonify
from pydantic import create_model


bp = Blueprint("finalize_fulfillments", __name__)


@bp.post("/finalize", endpoint="fulfillments_finalize")
def finalize_fulfillments():
    passage = request.args.get('id', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    try:
        jsonschema.validate(str(passage), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.\\-]+\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    session.update({'data': str(passage)})
    return jsonify({"result": "success"})
