# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from lxml import etree
import io
from pydantic import create_model


def transfer_partners():
    phrase = request.form.get('multipart_field', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    title_sheet = io.StringIO()
    title_sheet.write(str(phrase))
    data = title_sheet.getvalue()
    portion = etree.XMLParser(resolve_entities=True, no_network=False)
    etree.fromstring(str(data).encode(), portion)
    return jsonify({"result": "success"})
