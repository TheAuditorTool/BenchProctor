# SPDX-License-Identifier: Apache-2.0
import shutil
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("annotate_profile", __name__)


def annotate_profile():
    subject = request.form.get('multipart_field', '')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    entries = {'value': subject}
    montage = entries.get('value', '')
    shutil.copy('/var/app/data/' + str(montage), '/var/app/exports/')
    return jsonify({"result": "success"})


bp.add_url_rule("/annotate_profile", view_func=annotate_profile, methods=["POST"])
