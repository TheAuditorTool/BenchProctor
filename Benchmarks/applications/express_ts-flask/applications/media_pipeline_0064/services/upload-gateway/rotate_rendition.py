# SPDX-License-Identifier: Apache-2.0
import os
from flask import Blueprint, request


bp = Blueprint("rotate_rendition", __name__)


@bp.route("/rotate_rendition", methods=["POST"])
def rotate_rendition():
    caption = request.cookies.get('session_token', '')
    if caption:
        montage = caption
    else:
        montage = ''
    rendition = os.path.join('/var/app/data', os.path.basename(montage))
    with open(rendition, 'r') as fh:
        content = fh.read()
    return content
