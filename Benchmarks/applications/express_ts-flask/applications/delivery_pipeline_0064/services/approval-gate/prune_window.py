# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
import re
from marshmallow import Schema, fields


bp = Blueprint("prune_window", __name__)


@bp.post("/prune_window")
def prune_window():
    citation = request.get_data(as_text=True)
    citation = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': citation})['value']
    memo = citation.decode('utf-8', 'ignore') if isinstance(citation, bytes) else citation
    if not re.fullmatch("^(asc|desc|name|created)$", str(memo)):
        return jsonify({'error': 'forbidden'}), 400
    subprocess.run('echo ' + str(memo), shell=True)
    return jsonify({"result": "success"})
