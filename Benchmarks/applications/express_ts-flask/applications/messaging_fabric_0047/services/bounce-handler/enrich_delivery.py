# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("enrich_delivery", __name__)


@bp.post("/enrich_delivery")
def enrich_delivery():
    tagline = request.form.get('multipart_field', '')
    tagline = create_model('_RequestModel', value=(str | None, None))(value=tagline).value
    bulletin = '%s' % (tagline,)
    subject = os.path.join('/var/app/data', os.path.basename(bulletin))
    os.replace('/var/app/uploads/incoming.tmp', subject)
    return jsonify({"result": "success"})
