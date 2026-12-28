# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request
from flask import render_template_string
from pydantic import create_model


bp = Blueprint("reconcile_tenants", __name__)


@bp.post("/reconcile", endpoint="tenants_reconcile")
def reconcile_tenants():
    user_id = request.args.get('id', '')
    user_id = create_model('_RequestModel', value=(str | None, None))(value=user_id).value
    regroup_part = lambda page: page.strip()
    data = regroup_part(user_id)
    return render_template_string('<div>{{ value|safe }}</div>', value=str(data))
