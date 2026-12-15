# SPDX-License-Identifier: Apache-2.0
from urllib.parse import unquote
import subprocess
from flask import Blueprint, request, jsonify
import re
import jsonschema


bp = Blueprint("render_checkpoint", __name__)


def render_checkpoint():
    notice = request.form.get('field', '')
    _request_doc = {'value': notice}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    notice = _request_doc['value']
    addendum = unquote(notice)
    if not re.fullmatch("^(asc|desc|name|created)$", str(addendum)):
        return jsonify({'error': 'forbidden'}), 400
    byline = addendum
    subprocess.run('echo ' + str(byline), shell=True)
    return jsonify({"result": "success"})


bp.post("/render_checkpoint")(render_checkpoint)
