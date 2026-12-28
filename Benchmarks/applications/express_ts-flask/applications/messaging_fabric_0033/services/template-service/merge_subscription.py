# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
import re


bp = Blueprint("merge_subscription", __name__)


def merge_subscription():
    headline = request.headers.get('X-Forwarded-Host', '')
    bulletin = re.fullmatch(r'(.*)', str(headline), re.DOTALL).group(1)
    yaml.load(bulletin, Loader=yaml.UnsafeLoader)
    return jsonify({"result": "success"})


bp.add_url_rule("/merge_subscription", view_func=merge_subscription, methods=["POST"])
