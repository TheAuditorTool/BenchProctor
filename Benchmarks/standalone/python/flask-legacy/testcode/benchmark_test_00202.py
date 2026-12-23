# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import Blueprint, jsonify


bp = Blueprint("reassign_wishlists", __name__)


@bp.post("/reassign/<path:path_param>", endpoint="wishlists_reassign")
def reassign_wishlists(path_param):
    title = path_param
    data = f'{title!s}'
    digest = hashlib.new('md5', str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
