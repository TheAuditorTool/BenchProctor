# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
import bleach
from flask import request
from pydantic import create_model


bp = Blueprint("archive_partners", __name__)


@bp.post("/archive", endpoint="partners_archive")
def archive_partners():
    user_id = request.args.get('id', '')
    user_id = create_model('_RequestModel', value=(str | None, None))(value=user_id).value
    data = bytes.fromhex(user_id).decode('utf-8', 'ignore')
    data = bleach.clean(data)
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(data) + '</div>')
    return resp
