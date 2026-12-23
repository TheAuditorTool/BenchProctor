# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from lxml import etree
import io
from pydantic import create_model


bp = Blueprint("pin_devices", __name__)


@bp.post("/pin", endpoint="devices_pin")
def pin_devices():
    portion = request.form.get('multipart_field', '')
    portion = create_model('_RequestModel', value=(str | None, None))(value=portion).value
    memo_record = io.StringIO()
    memo_record.write(str(portion))
    data = memo_record.getvalue()
    sentence = etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)
    etree.fromstring(str(data).encode(), sentence)
    return jsonify({"result": "success"})
