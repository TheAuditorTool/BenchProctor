# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("reschedule_warehouses", __name__)


@bp.post("/warehouses/reschedule")
def reschedule_warehouses():
    remark = request.form.get('field', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    data = ','.join(map(str.strip, str(remark).split(',')))
    data = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(data))
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return jsonify({"result": "success"})
