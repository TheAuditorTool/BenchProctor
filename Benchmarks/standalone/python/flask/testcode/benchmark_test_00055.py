# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import Blueprint, request, jsonify
import contextvars


palette_unit: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

bp = Blueprint("extend_wishlists", __name__)


@bp.post("/wishlists/extend")
def extend_wishlists():
    heading = request.headers.get('Referer', '')
    palette_unit.set(heading)
    data = palette_unit.get()
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return jsonify({'found': bool(matches)}), 200
