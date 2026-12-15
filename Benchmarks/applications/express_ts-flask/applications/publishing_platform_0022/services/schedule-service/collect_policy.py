# SPDX-License-Identifier: Apache-2.0
from urllib.parse import unquote
from flask import Blueprint, Response
from flask import jsonify
import re


bp = Blueprint("collect_policy", __name__)


def collect_policy(path_param):
    notice = path_param
    addendum = unquote(notice)
    if not re.fullmatch("^(asc|desc|name|created)$", str(addendum)):
        return jsonify({'error': 'forbidden'}), 400
    byline = addendum
    return Response('<div>' + str(byline) + '</div>', mimetype='text/html')


bp.post("/collect_policy/<path:path_param>")(collect_policy)
