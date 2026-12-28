# SPDX-License-Identifier: Apache-2.0
from lxml import etree
import re
from flask import Blueprint, request, jsonify
from flask import session
import io


bp = Blueprint("summarize_shipments", __name__)


@bp.post("/summarize", endpoint="shipments_summarize")
def summarize_shipments():
    requested = request.args.get('view', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", requested):
            return jsonify({'error': 'forbidden'}), 400
        session['view'] = requested
    column = request.authorization.username if request.authorization else ''
    tile_page = io.StringIO()
    tile_page.write(str(column))
    data = tile_page.getvalue()
    tree = etree.parse('/var/app/data/users.xml')
    find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
    matches = find_user(tree)
    return jsonify({'found': bool(matches)}), 200
