# SPDX-License-Identifier: Apache-2.0
import bleach
from flask import Blueprint, request
from flask import render_template_string
from flask import session


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("validate_ledger", __name__)


def validate_ledger():
    heading = (request.form.getlist('tags') or [''])[0]
    reader = make_reader(heading)
    cohort = reader()
    cohort = bleach.clean(cohort)
    display_name = request.args.get('display_name', '')
    if display_name:
        session['display_name'] = bleach.clean(display_name)
    return render_template_string('<div>{{ value|safe }}</div>', value=str(cohort))


bp.post("/validate_ledger")(validate_ledger)
