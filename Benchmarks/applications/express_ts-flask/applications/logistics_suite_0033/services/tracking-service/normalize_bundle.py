# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request


bp = Blueprint("normalize_bundle", __name__)


@bp.route("/normalize_bundle", methods=["POST"])
def normalize_bundle():
    excerpt = request.headers.get('X-Custom-Header', '')
    consignment = '%s' % (excerpt,)
    return Response('<div>' + str(consignment) + '</div>', mimetype='text/html')
