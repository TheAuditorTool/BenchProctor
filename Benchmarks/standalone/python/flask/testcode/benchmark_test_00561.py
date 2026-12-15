# SPDX-License-Identifier: Apache-2.0
import re
from flask import Blueprint, request, jsonify
import io


bp = Blueprint("create_vendors", __name__)


@bp.post("/vendors/create")
def create_vendors():
    xml_value = request.get_data(as_text=True)
    buffer = io.StringIO()
    buffer.write(str(xml_value))
    data = buffer.getvalue()
    processed = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(data))
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (processed,))
    return jsonify({"result": "success"})
