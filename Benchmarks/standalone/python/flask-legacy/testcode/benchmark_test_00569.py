# SPDX-License-Identifier: Apache-2.0
import io
import defusedxml.ElementTree
from flask import request, jsonify
from pydantic import create_model
from app_runtime import db


def reserve_purchases():
    multipart_value = request.form.get('multipart_field', '')
    multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
    regroup_panel = lambda portion: portion.strip()
    data = regroup_panel(multipart_value)
    requested = request.args.get('columns', '<columns/>')
    requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('columns=' + str(requested),))
    for _event, element in defusedxml.ElementTree.iterparse(io.BytesIO(str(data).encode()), events=('end',), forbid_dtd=True):
        element.clear()
    return jsonify({"result": "success"})
