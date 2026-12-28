# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import re
import jsonschema


def merge_returns():
    requested = request.args.get('direction', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
    sample = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': sample}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sample = _request_doc['value']
    data, detail_record, heading = str(sample).partition('\x00')
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    data = str(data == 'true')
    exec(str(data))
    return jsonify({"result": "success", "direction": requested})
