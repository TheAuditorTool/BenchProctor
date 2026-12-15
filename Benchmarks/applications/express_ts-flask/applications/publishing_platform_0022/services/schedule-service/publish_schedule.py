# SPDX-License-Identifier: Apache-2.0
import shutil
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("schedule_publication", __name__)


def schedule_publication():
    phrase = (request.get_json(silent=True) or {}).get("publishing_payload", "")
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    shutil.copy('/var/app/data/' + str(phrase), '/var/app/exports/')
    return jsonify({"result": "success"})


bp.post("/schedule_publication")(schedule_publication)
