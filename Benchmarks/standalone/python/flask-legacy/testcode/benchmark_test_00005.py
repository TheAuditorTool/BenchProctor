# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify


bp = Blueprint("pause_donations", __name__)


@bp.post("/pause", endpoint="donations_pause")
def pause_donations():
    referer_value = request.headers.get('Referer', '')
    data, _sep, _rest = str(referer_value).partition('\x00')
    os.system('echo ' + str(data))
    return jsonify({"result": "success"})
