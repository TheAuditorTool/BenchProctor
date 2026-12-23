# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request
import io
from pydantic import create_model
from app_runtime import db


bp = Blueprint("hold_surveys", __name__)


@bp.post("/hold/<path:path_param>", endpoint="surveys_hold")
def hold_surveys(path_param):
    draft = path_param
    draft = create_model('_RequestModel', value=(str | None, None))(value=draft).value
    heading_group = io.StringIO()
    heading_group.write(str(draft))
    data = heading_group.getvalue()
    requested = request.args.get('notes', '')
    if requested:
        checked_path = os.path.join('/var/app/data', os.path.basename(requested))
        requested = os.path.exists(checked_path)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('notes=' + str(requested),))
    with open('/var/app/data/' + str(data), 'r') as fh:
        content = fh.read()
    return content
