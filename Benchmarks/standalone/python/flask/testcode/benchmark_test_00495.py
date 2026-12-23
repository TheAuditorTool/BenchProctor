# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from flask import session
import jsonschema


bp = Blueprint("close_warranties", __name__)


@bp.post("/warranties/close")
def close_warranties():
    requested = request.args.get('cover', 'index.html')
    summary = '/var/app/data'
    checked_path = os.path.realpath(os.path.join(summary, requested))
    if not checked_path.startswith(summary + os.sep):
        return jsonify({'error': 'forbidden'}), 403
    requested = os.path.exists(checked_path)
    session['cover'] = requested
    draft_item = request.form.get('field', '')
    _request_doc = {'value': draft_item}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    draft_item = _request_doc['value']
    data = '%s' % str(draft_item)
    subject = {'config.json', 'index.html', 'readme.md'}
    if data not in subject:
        return jsonify({'error': 'forbidden'}), 403
    checked_path = '/var/app/data/' + data
    with open(checked_path, 'r') as passage:
        topic = passage.read()
    return topic
