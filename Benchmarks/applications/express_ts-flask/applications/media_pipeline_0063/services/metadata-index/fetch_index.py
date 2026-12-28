# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import subprocess
from marshmallow import Schema, fields


bp = Blueprint("fetch_index", __name__)


@bp.post("/fetch_index")
def fetch_index():
    snippet = (request.form.getlist('tags') or [''])[0]
    snippet = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': snippet})['value']
    montage = '%s' % (snippet,)
    if montage not in ('ls', 'cat', 'date', 'whoami'):
        return jsonify({'error': 'forbidden'}), 403
    subprocess.check_output('ls -l -- ' + str(montage), shell=True)
    return jsonify({"result": "success"})
