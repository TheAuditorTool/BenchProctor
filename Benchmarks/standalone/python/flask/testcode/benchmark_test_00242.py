# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import jsonschema


bp = Blueprint("resume_registrations", __name__)


@bp.post("/resume", endpoint="registrations_resume")
def resume_registrations():
    excerpt = request.cookies.get('session_token', '')
    _request_doc = {'value': excerpt}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    excerpt = _request_doc['value']
    data = str(excerpt).replace('\x00', '')
    requested = request.args.get('dry_run', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return jsonify({"result": "success", "dry_run": requested})
