# SPDX-License-Identifier: Apache-2.0
import html
from flask import Blueprint, request


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("annotate_policy", __name__)


@bp.route("/annotate_policy", methods=["POST"])
def annotate_policy():
    subtitle = request.get_data(as_text=True)
    reader = make_reader(subtitle)
    handshake = reader()
    memo = html.escape(handshake)
    return '<div>' + str(memo) + '</div>'
