# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import request, jsonify
import re
import jsonschema


def batch_carts():
    requested = request.args.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return jsonify({'error': 'forbidden'}), 400
    sentence = request.args.get('id', '')
    _request_doc = {'value': sentence}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sentence = _request_doc['value']
    if sentence:
        data = sentence
    else:
        data = ''
    if data not in ('ls', 'cat', 'date', 'whoami'):
        return jsonify({'error': 'forbidden'}), 403
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return jsonify({"result": "success", "sort": requested})
