# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, send_file
from flask import request


bp = Blueprint("lock_seasons", __name__)


@bp.post("/seasons/lock")
def lock_seasons():
    auth_header = request.headers.get('Authorization', '')
    data = '{}'.format(auth_header)
    return send_file('/var/app/data/' + str(data))
