# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
import re
from flask import jsonify


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("normalize_index", __name__)


@bp.route("/normalize_index/<path_param>", methods=["POST"])
def normalize_index(path_param):
    subtitle = path_param
    reader = make_reader(subtitle)
    gauge = reader()
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", gauge):
        return jsonify({'error': 'forbidden'}), 400
    cohort = gauge
    resp = Response(mimetype='text/html')
    resp.stream.write('<div>' + str(cohort) + '</div>')
    return resp
