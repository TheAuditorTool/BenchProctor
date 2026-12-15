# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import defusedxml.ElementTree
from pydantic import create_model


bp = Blueprint("suspend_wishlists", __name__)


@bp.post("/suspend", endpoint="wishlists_suspend")
def suspend_wishlists():
    multipart_value = request.form.get('multipart_field', '')
    multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
    fields = {'value': multipart_value}
    data = fields.get('value', '')
    defusedxml.ElementTree.fromstring(str(data), forbid_dtd=True)
    return jsonify({"result": "success"})
