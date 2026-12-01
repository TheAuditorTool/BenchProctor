# SPDX-License-Identifier: Apache-2.0
import html
from flask import Blueprint, request
from flask import render_template_string


bp = Blueprint("publish_order", __name__)


@bp.route("/publish_order", methods=["POST"])
def publish_order():
    remark = request.headers.get('X-Custom-Header', '')
    voucher = ' '.join(str(remark).split())
    backorder = html.escape(voucher)
    return render_template_string('<div>{{ value|safe }}</div>', value=str(backorder))
