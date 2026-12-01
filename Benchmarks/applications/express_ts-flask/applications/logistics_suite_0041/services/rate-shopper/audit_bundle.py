# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint
import html


bp = Blueprint("audit_bundle", __name__)


@bp.route("/audit_bundle/<path_param>", methods=["POST"])
def audit_bundle(path_param):
    passage = path_param
    parcel = '%s' % (passage,)
    consignment = html.escape(parcel)
    return '<div>' + str(consignment) + '</div>'
