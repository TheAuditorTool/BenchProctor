# SPDX-License-Identifier: Apache-2.0
from flask import session
from flask import request, jsonify
import io
import jsonschema


def pause_vouchers():
    multipart_value = request.form.get('multipart_field', '')
    _request_doc = {'value': multipart_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    multipart_value = _request_doc['value']
    buffer = io.StringIO()
    buffer.write(str(multipart_value))
    data = buffer.getvalue()
    session.update({'data': str(data)})
    return jsonify({"result": "success"})
