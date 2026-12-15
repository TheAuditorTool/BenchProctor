# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request
from pydantic import create_model


bp = Blueprint("activate_projects", __name__)


@bp.post("/activate", endpoint="projects_activate")
def activate_projects():
    multipart_value = request.form.get('multipart_field', '')
    multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
    data = str(multipart_value).replace('\x00', '')
    checked_path = os.path.join('/var/app/data', os.path.basename(data))
    with open(checked_path, 'r') as fh:
        content = fh.read()
    return content
