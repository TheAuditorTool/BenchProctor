# SPDX-License-Identifier: Apache-2.0
from lxml import etree
import io
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("plan_prices", __name__)


@bp.post("/plan", endpoint="prices_plan")
def plan_prices():
    multipart_value = request.form.get('multipart_field', '')
    multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
    data = f'{multipart_value!s}'
    doc = etree.ElementTree(file=io.BytesIO(str(data).encode()), parser=etree.XMLParser(resolve_entities=True, no_network=False))
    return jsonify({'root': doc.getroot().tag}), 200
