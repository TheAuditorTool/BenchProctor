# SPDX-License-Identifier: Apache-2.0
import os
from flask import request, jsonify
import jsonschema


def detail_tours():
    draft = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': draft}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    draft = _request_doc['value']
    data = '{}'.format(draft)
    memo_part = '/var/app/data'
    checked_path = os.path.realpath(os.path.join(memo_part, data))
    if not checked_path.startswith(memo_part + os.sep):
        return jsonify({'error': 'forbidden'}), 403
    os.unlink(checked_path)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/tours/detail", view_func=detail_tours, methods=["POST"])
