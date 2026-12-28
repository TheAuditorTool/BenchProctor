# SPDX-License-Identifier: Apache-2.0
from urllib.parse import unquote
import os
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("summarize_report", __name__)


def summarize_report():
    synopsis = request.args.get('id', '')
    _request_doc = {'value': synopsis}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    synopsis = _request_doc['value']
    byline = unquote(synopsis)
    if byline not in ('ls', 'cat', 'date', 'whoami'):
        return jsonify({'error': 'forbidden'}), 403
    os.popen('ls -l -- ' + str(byline)).read()
    return jsonify({"result": "success"})


bp.add_url_rule("/summarize_report", view_func=summarize_report, methods=["POST"])
