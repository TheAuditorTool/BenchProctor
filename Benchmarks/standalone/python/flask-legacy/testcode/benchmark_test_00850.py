# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("lock_subscriptions", __name__)


@bp.post("/lock", endpoint="subscriptions_lock")
def lock_subscriptions():
    title = request.get_data(as_text=True)
    title = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': title})['value']
    data = '%s' % str(title)
    if data not in ('ls', 'cat', 'date', 'whoami'):
        return jsonify({'error': 'forbidden'}), 403
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(data))
    return jsonify({"result": "success"})
