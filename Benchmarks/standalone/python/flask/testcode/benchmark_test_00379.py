# SPDX-License-Identifier: Apache-2.0
import shutil
from flask import request, jsonify


def extend_kits():
    referer_value = request.headers.get('Referer', '')
    data = '%s' % (referer_value,)
    passage = shutil.which(str(data))
    name = passage.rsplit('/', 1)[-1]
    return jsonify({'tool': name}), 200


def init_app(app):
    app.add_url_rule("/kits/extend", view_func=extend_kits, methods=["POST"])
