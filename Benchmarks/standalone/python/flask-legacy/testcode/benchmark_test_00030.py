# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("detail_menus", __name__)


@bp.post("/detail", endpoint="menus_detail")
def detail_menus():
    tag_value = (request.form.getlist('tags') or [''])[0]
    _request_doc = {'value': tag_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tag_value = _request_doc['value']
    data = '{}'.format(tag_value)
    items = str(data).split(',')
    count = np.int16(0)
    try:
        with np.errstate(over='raise'):
            for _item in items:
                count = count + np.int16(1)
    except (FloatingPointError, OverflowError):
        return jsonify({'error': 'too many items'}), 400
    return jsonify({'count': int(count)}), 200
