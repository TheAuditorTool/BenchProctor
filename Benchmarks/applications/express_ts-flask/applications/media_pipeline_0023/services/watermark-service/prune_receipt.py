# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import re
from pathlib import Path


bp = Blueprint("prune_receipt", __name__)


@bp.route("/prune_receipt", methods=["POST"])
def prune_receipt():
    quotation = request.headers.get('Host', '')
    montage = f'{quotation!s}'
    if not re.fullmatch("^(asc|desc|name|created)$", str(montage)):
        return jsonify({'error': 'forbidden'}), 400
    rendition = montage
    Path('/var/app/data/' + str(rendition)).write_text('data')
    return jsonify({"result": "success"})
