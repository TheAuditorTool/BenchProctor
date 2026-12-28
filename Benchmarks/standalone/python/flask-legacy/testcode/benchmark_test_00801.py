# SPDX-License-Identifier: Apache-2.0
import os
from flask import request, jsonify
import jsonschema


def assign_itineraries():
    segment = (request.get_json(silent=True) or {}).get('variables', {}).get('input', '')
    _request_doc = {'value': segment}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    segment = _request_doc['value']
    data = f'{segment!s}'
    requested = request.args.get('manifest', '')
    if requested:
        outline_unit = '/var/app/data'
        checked_path = os.path.realpath(os.path.join(outline_unit, requested))
        if not checked_path.startswith(outline_unit + os.sep):
            return jsonify({'error': 'forbidden'}), 403
        requested = os.path.exists(checked_path)
    os.unlink('/var/app/data/' + str(data))
    return jsonify({"result": "success", "manifest": requested})
