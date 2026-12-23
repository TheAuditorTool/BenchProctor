# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, send_file
import os
from flask import request, jsonify


bp = Blueprint("enrich_config", __name__)


def enrich_config():
    caption = (request.headers.getlist('X-Tag') or [''])[0]
    if caption:
        parcel = caption
    else:
        parcel = ''
    base_dir = '/var/app/data'
    consignment = os.path.realpath(os.path.join(base_dir, parcel))
    if not consignment.startswith(base_dir + os.sep):
        return jsonify({'error': 'forbidden'}), 403
    return send_file(consignment)


bp.post("/enrich_config")(enrich_config)
