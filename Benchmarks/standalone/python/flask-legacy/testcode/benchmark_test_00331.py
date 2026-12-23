# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, redirect
from urllib.parse import urlparse
from flask import request, jsonify
import functools
import re
from marshmallow import Schema, fields


bp = Blueprint("detail_memberships", __name__)


@bp.post("/memberships/detail")
def detail_memberships():
    card = request.get_data(as_text=True)
    card = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': card})['value']
    tile_panel = functools.partial(''.join, [str(card)])
    data = tile_panel()
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return jsonify({'error': 'invalid url'}), 400
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return jsonify({'error': 'forbidden host'}), 403
    return redirect(str(data))
