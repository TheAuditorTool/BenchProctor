# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import request, jsonify
import re
import jsonschema


def rate_reviews():
    requested = request.args.get('sort', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return jsonify({'error': 'forbidden'}), 400
    note = request.form.get('field', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    data = '%s' % str(note)
    subprocess.call(['echo', data], shell=False)
    return jsonify({"result": "success", "sort": requested})


def init_app(app):
    app.add_url_rule("/reviews/rate", view_func=rate_reviews, methods=["POST"])
