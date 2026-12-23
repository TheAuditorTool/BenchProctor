# SPDX-License-Identifier: Apache-2.0
import io
import bleach
from flask import Blueprint, request
from flask import session
from marshmallow import Schema, fields


bp = Blueprint("build_bundle", __name__)


@bp.route("/build_bundle", methods=["POST"])
def build_bundle():
    notice = request.files['upload'].read().decode('utf-8', 'ignore')
    notice = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': notice})['value']
    def normalize(value):
        return value.strip()
    verdict = normalize(notice)
    verdict = bleach.clean(verdict)
    display_name = request.args.get('display_name', '')
    if display_name:
        session['display_name'] = bleach.clean(display_name)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(verdict) + '</div>', '</main>'])
    return page.getvalue(), 200, {'Content-Type': 'text/html'}
