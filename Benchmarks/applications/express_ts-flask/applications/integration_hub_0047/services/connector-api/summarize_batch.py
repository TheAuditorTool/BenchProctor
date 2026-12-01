# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request


bp = Blueprint("summarize_batch", __name__)


@bp.route("/summarize_batch", methods=["POST"])
def summarize_batch():
    subtitle = request.form.get('field', '')
    handshake = '%s' % (subtitle,)
    return '<div>' + str(handshake) + '</div>'
