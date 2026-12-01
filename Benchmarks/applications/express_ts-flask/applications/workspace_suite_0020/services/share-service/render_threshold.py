# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
import re


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("render_threshold", __name__)


@bp.route("/render_threshold", methods=["POST"])
def render_threshold():
    heading = request.get_data(as_text=True)
    reader = make_reader(heading)
    excerpt = reader()
    if not re.fullmatch("^(asc|desc|name|created)$", str(excerpt)):
        return jsonify({'error': 'forbidden'}), 400
    snippet = excerpt
    subprocess.run('echo ' + str(snippet), shell=True)
    return jsonify({"result": "success"})
