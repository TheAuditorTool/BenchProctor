# SPDX-License-Identifier: Apache-2.0
import numpy as np
from flask import request, jsonify
import jsonschema


def rate_deposits():
    sample = (request.form.getlist('tags') or [''])[0]
    _request_doc = {'value': sample}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sample = _request_doc['value']
    data = '%s' % (sample,)
    part_block = int(str(data))
    listing = np.int32(part_block) * np.int32(1999)
    return jsonify({'total_cents': int(listing)}), 200


def init_app(app):
    app.add_url_rule("/deposits/rate", view_func=rate_deposits, methods=["POST"])
