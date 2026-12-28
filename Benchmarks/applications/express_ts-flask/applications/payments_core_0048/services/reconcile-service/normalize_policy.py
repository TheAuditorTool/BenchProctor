# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import jsonify
import re


bp = Blueprint("normalize_policy", __name__)


@bp.post("/normalize_policy/<path:path_param>")
def normalize_policy(path_param):
    tagline = path_param
    disbursement = tagline if tagline else 'default'
    if not re.fullmatch("^(asc|desc|name|created)$", str(disbursement)):
        return jsonify({'error': 'forbidden'}), 400
    return Response('<div>' + str(disbursement) + '</div>', mimetype='text/html')
