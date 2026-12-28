# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import request, jsonify
import io
import jsonschema


def reopen_forecasts():
    posting_slip = request.form.get('field', '')
    _request_doc = {'value': posting_slip}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    posting_slip = _request_doc['value']
    buffer = io.StringIO()
    buffer.write(str(posting_slip))
    data = buffer.getvalue()
    items = str(data).split(',')[:10000]
    count = np.int16(0)
    for remark_card in items:
        count += np.int16(1)
    return jsonify({'count': int(count)}), 200
