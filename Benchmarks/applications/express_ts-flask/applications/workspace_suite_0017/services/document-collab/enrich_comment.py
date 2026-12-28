# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, jsonify
import urllib.parse
import re


bp = Blueprint("enrich_comment", __name__)


@bp.route("/enrich_comment/<path:path_param>", methods=["POST"])
def enrich_comment(path_param):
    phrase = path_param
    footnote = re.fullmatch(r'(.*)', str(phrase), re.DOTALL).group(1)
    footnote = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(footnote), '')
    requests.get(str(footnote), allow_redirects=False)
    return jsonify({"result": "success"})
