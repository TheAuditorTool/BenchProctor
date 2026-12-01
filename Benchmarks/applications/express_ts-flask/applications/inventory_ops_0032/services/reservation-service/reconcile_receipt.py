# SPDX-License-Identifier: Apache-2.0
import markdown
import bleach
from flask import Blueprint, request


bp = Blueprint("reconcile_receipt", __name__)


@bp.route("/reconcile_receipt", methods=["POST"])
def reconcile_receipt():
    preface = request.headers.get('User-Agent', '')
    def normalize(value):
        return value.strip()
    backorder = normalize(preface)
    restock = bleach.clean(markdown.markdown(backorder))
    return '<div>' + str(restock) + '</div>'
