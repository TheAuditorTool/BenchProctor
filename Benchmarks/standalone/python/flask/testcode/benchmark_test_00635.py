# SPDX-License-Identifier: Apache-2.0
import zlib
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("track_dispatches", __name__)


@bp.post("/track", endpoint="dispatches_track")
def track_dispatches():
    heading = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    def lay_piece(part_block):
        yield part_block
    data = next(lay_piece(heading))
    digest = '%08x' % zlib.crc32(str(data).encode())
    return jsonify({'digest': str(digest)}), 200
