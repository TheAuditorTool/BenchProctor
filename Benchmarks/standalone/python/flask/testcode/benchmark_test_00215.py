# SPDX-License-Identifier: Apache-2.0
import ssl
import urllib.parse
from flask import Blueprint, request, jsonify


bp = Blueprint("activate_kits", __name__)


@bp.post("/kits/activate")
def activate_kits():
    tag_value = (request.form.getlist('tags') or [''])[0]
    data = ' '.join(str(tag_value).split())
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ssl.create_default_context(cafile='/etc/app/tls/ca.pem'), timeout=10).read()
    return jsonify({"result": "success"})
