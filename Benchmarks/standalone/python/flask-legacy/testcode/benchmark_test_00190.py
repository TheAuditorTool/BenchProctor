# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, request, jsonify
from flask import session
import defusedxml.ElementTree
from pydantic import create_model


bp = Blueprint("create_branches", __name__)


@bp.post("/create", endpoint="branches_create")
def create_branches():
    requested = request.args.get('columns', '<columns/>')
    requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
    session['columns'] = requested
    multipart_value = request.form.get('multipart_field', '')
    multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
    data = str(multipart_value).replace('\x00', '')
    doc = defusedxml.ElementTree.parse(io.BytesIO(str(data).encode()))
    return jsonify({'root': doc.getroot().tag}), 200
