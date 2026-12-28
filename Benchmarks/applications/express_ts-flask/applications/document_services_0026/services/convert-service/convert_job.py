# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, send_file
import os
from flask import request


bp = Blueprint("run_conversion", __name__)


def run_conversion():
    notice = (request.get_json(silent=True) or {}).get("documents_payload", "")
    dossier = os.path.join('/var/app/data', os.path.basename(notice))
    return send_file(dossier)


bp.post("/run_conversion")(run_conversion)
