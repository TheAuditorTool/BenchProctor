# SPDX-License-Identifier: Apache-2.0
import ssl
import urllib.parse
from flask import request, jsonify


def transfer_contacts():
    tag_value = (request.form.getlist('tags') or [''])[0]
    kind = 'json' if str(tag_value).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(tag_value).strip()
        case _:
            data = str(tag_value)
    ctx = ssl.create_default_context(cafile='/etc/app/tls/ca.pem')
    urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ctx, timeout=10).read()
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/contacts/transfer", view_func=transfer_contacts, methods=["POST"])
