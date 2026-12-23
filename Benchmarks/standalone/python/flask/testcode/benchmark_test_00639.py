# SPDX-License-Identifier: Apache-2.0
from flask import session
from flask import request, jsonify
import re
import jsonschema


def assign_articles():
    requested = request.args.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return jsonify({'error': 'forbidden'}), 400
    topic = request.headers.get('Origin', '')
    _request_doc = {'value': topic}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    topic = _request_doc['value']
    data = ','.join(map(str.strip, str(topic).split(',')))
    session['data'] = str(data)
    return jsonify({"result": "success", "sort": requested})
