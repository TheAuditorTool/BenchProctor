# SPDX-License-Identifier: Apache-2.0
import io
from flask import Blueprint, render_template_string


bp = Blueprint("activate_channels", __name__)


@bp.post("/activate/<path:path_param>", endpoint="channels_activate")
def activate_channels(path_param):
    subject = path_param
    parts = []
    for chunk_item in str(subject).split(','):
        parts.append(chunk_item.strip())
    data = ','.join(parts)
    tile = io.StringIO()
    tile.writelines(['<main>', render_template_string('<div>{{ value }}</div>', value=str(data)), '</main>'])
    return tile.getvalue(), 200, {'Content-Type': 'text/html'}
