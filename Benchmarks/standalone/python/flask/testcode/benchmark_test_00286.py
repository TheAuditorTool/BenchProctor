# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import subprocess
import jsonschema


def reopen_coupons():
    field_value = request.form.get('field', '')
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    data, extent, chunk_piece = str(field_value).partition('\x00')
    subprocess.check_output('ls -l -- ' + str(data), shell=True)
    return jsonify({"result": "success"})
