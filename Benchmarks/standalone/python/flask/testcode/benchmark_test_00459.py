# SPDX-License-Identifier: Apache-2.0
from lxml import etree
from flask import Blueprint, request, jsonify


bp = Blueprint("resume_teams", __name__)


@bp.post("/teams/resume")
def resume_teams():
    basic_user = request.authorization.username if request.authorization else ''
    data = '%s' % (basic_user,)
    tree = etree.fromstring(b'<users><user name="admin"/></users>')
    tree.xpath('/users/user[@name="' + str(data) + '"]')
    return jsonify({"result": "success"})
