# SPDX-License-Identifier: Apache-2.0
import io
from lxml import etree
import defusedxml.ElementTree
from flask import Blueprint, request, jsonify
from flask import session
from pydantic import create_model


bp = Blueprint("archive_venues", __name__)


@bp.post("/archive", endpoint="venues_archive")
def archive_venues():
    multipart_value = request.form.get('multipart_field', '')
    multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
    data = '%s' % str(multipart_value)
    requested = request.args.get('filters', '<filters/>')
    requested = defusedxml.ElementTree.fromstring(requested).tag
    session['filters'] = requested
    for _event, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=True, resolve_entities=True, no_network=False):
        element.clear()
    return jsonify({"result": "success"})
