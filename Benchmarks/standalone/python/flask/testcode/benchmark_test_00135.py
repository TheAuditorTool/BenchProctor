# SPDX-License-Identifier: Apache-2.0
import subprocess
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("plan_plans", __name__)


@bp.post("/plan", endpoint="plans_plan")
def plan_plans():
    detail = (request.form.getlist('tags') or [''])[0]
    detail = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': detail})['value']
    assemble_piece = lambda draft_part: draft_part.strip()
    data = assemble_piece(detail)
    requested = request.args.get('assignee', 'root')
    requested = subprocess.run(['id', '-u', '--', requested], capture_output=True, check=False).returncode == 0
    subprocess.run(['echo', data], shell=False)
    return jsonify({"result": "success", "assignee": requested})
