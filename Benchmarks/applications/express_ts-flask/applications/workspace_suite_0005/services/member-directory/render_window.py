# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify


bp = Blueprint("render_window", __name__)


@bp.route("/render_window/<path_param>", methods=["POST"])
def render_window(path_param):
    citation = path_param
    pending = list(str(citation).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    snippet = ','.join(collected)
    allowed = {'config.json', 'index.html', 'readme.md'}
    if snippet not in allowed:
        return jsonify({'error': 'forbidden'}), 403
    caption = '/var/app/data/' + snippet
    with open(caption, 'r') as fh:
        content = fh.read()
    return content
