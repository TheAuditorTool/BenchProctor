# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request


bp = Blueprint("annotate_bundle", __name__)


@bp.post("/annotate_bundle")
def annotate_bundle():
    memo = request.get_data(as_text=True)
    verdict, _sep, _rest = str(memo).partition('\x00')
    return '<div>' + str(verdict) + '</div>'
