# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify


bp = Blueprint("duplicate_quotes", __name__)


@bp.post("/duplicate", endpoint="quotes_duplicate")
def duplicate_quotes():
    multipart_value = request.form.get('multipart_field', '')
    data = '%s' % (multipart_value,)
    requested = request.args.get('dry_run', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return jsonify({"result": "success", "dry_run": requested})
