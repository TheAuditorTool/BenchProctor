# SPDX-License-Identifier: Apache-2.0
import html
from flask import Blueprint, request


bp = Blueprint("reassign_parcels", __name__)


@bp.post("/parcels/reassign")
def reassign_parcels():
    paragraph = request.headers.get('User-Agent', '')
    field_item = str(paragraph).split(',')
    data = ' '.join(field_item)
    data = html.escape(data)
    return '<div>' + str(data) + '</div>'
