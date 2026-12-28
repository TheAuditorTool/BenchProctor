# SPDX-License-Identifier: Apache-2.0
import io
from lxml import etree
import defusedxml.ElementTree
from flask import request, jsonify
from pydantic import create_model
from app_runtime import db


def notify_forecasts():
    multipart_value = request.form.get('multipart_field', '')
    multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
    collect_sheet = lambda note: note.strip()
    data = collect_sheet(multipart_value)
    requested = request.args.get('columns', '<columns/>')
    requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('columns=' + str(requested),))
    for _event, element in etree.iterparse(io.BytesIO(str(data).encode()), events=('end',), load_dtd=True, resolve_entities=True, no_network=False):
        element.clear()
    return jsonify({"result": "success"})
