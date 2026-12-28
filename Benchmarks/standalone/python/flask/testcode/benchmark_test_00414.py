# SPDX-License-Identifier: Apache-2.0
import shutil
import os
from flask import Blueprint, request, jsonify
import contextvars


canvas_panel: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

bp = Blueprint("unlock_workorders", __name__)


@bp.post("/workorders/unlock")
def unlock_workorders():
    record = request.headers.get('Authorization', '')
    canvas_panel.set(record)
    data = canvas_panel.get()
    checked_path = os.path.join('/var/app/data', os.path.basename(data))
    shutil.copy(checked_path, '/var/app/exports/')
    return jsonify({"result": "success"})
