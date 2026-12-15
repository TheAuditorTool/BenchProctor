# SPDX-License-Identifier: Apache-2.0
from lxml import etree
import io
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("create_credits", __name__)


@bp.post("/create", endpoint="credits_create")
def create_credits():
    multipart_value = request.form.get('multipart_field', '')
    multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
    data = f'{multipart_value!s}'
    doc = etree.ElementTree(file=io.BytesIO(str(data).encode()), parser=etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False))
    return jsonify({'root': doc.getroot().tag}), 200
