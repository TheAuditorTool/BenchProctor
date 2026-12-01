# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request
from flask import render_template_string


bp = Blueprint("archive_manifest", __name__)


@bp.route("/archive_manifest", methods=["POST"])
def archive_manifest():
    transcript = request.headers.get('Authorization', '')
    backorder = '%s' % (transcript,)
    return render_template_string('{{ value }}', value=backorder)
