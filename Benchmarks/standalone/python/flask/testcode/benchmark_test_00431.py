# SPDX-License-Identifier: Apache-2.0
import os
import re
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields
from app_runtime import db


bp = Blueprint("plan_subscriptions", __name__)


@bp.post("/plan", endpoint="subscriptions_plan")
def plan_subscriptions():
    entry = request.get_data(as_text=True)
    entry = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': entry})['value']
    data = '%s' % str(entry)
    requested = request.args.get('tab', 'summary')
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", requested):
        return jsonify({'error': 'forbidden'}), 400
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('tab=' + str(requested),))
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(data))
    return jsonify({"result": "success"})
