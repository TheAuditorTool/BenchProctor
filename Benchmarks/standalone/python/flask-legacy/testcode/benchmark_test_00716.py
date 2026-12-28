# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import request, jsonify
import jsonschema


def reassign_facilities():
    user_id = request.args.get('id', '')
    _request_doc = {'value': user_id}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    user_id = _request_doc['value']
    parts = []
    for token in str(user_id).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    requested = request.args.get('assignee', 'root')
    requested = subprocess.run(['groups', '--', requested], capture_output=True, check=False).returncode == 0
    if data not in ('ls', 'cat', 'date', 'whoami'):
        return jsonify({'error': 'forbidden'}), 403
    subprocess.run(['sh'], input='ls -l -- ' + str(data), text=True, capture_output=True)
    return jsonify({"result": "success", "assignee": requested})
