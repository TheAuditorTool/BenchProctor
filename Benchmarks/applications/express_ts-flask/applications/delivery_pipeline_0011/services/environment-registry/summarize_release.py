# SPDX-License-Identifier: Apache-2.0
from urllib.parse import unquote
import re
from flask import Blueprint, jsonify


bp = Blueprint("summarize_release", __name__)


def summarize_release(path_param):
    passage = path_param
    phrase = unquote(passage)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", phrase):
        return jsonify({'error': 'forbidden'}), 400
    return '<div>' + str(phrase) + '</div>'


bp.post("/summarize_release/<path:path_param>")(summarize_release)
