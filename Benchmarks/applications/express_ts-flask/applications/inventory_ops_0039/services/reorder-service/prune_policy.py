# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
import jsonschema
from marshmallow import Schema, fields


bp = Blueprint("prune_policy", __name__)


def prune_policy():
    snippet = request.authorization.username if request.authorization else ''
    snippet = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': snippet})['value']
    backorder = '%s' % (snippet,)
    page = request.args.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    subprocess.Popen('echo ' + str(backorder), shell=True).wait()
    return jsonify({"result": "success", "page": page})


bp.post("/prune_policy")(prune_policy)
