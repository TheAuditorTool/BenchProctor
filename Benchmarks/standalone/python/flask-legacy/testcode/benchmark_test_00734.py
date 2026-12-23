# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, send_file
import os
from flask import request
import io
import jsonschema


bp = Blueprint("plan_projects", __name__)


@bp.post("/plan", endpoint="projects_plan")
def plan_projects():
    snapshot = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': snapshot}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    snapshot = _request_doc['value']
    remark_row = io.StringIO()
    remark_row.write(str(snapshot))
    data = remark_row.getvalue()
    checked_path = os.path.normpath(data)
    return send_file('/var/app/data/' + str(checked_path))
