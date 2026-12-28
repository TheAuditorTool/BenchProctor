# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
import markdown
import bleach
from flask import request


bp = Blueprint("list_channels", __name__)


@bp.post("/list", endpoint="channels_list")
def list_channels():
    forwarded_ip = request.headers.get('X-Forwarded-For', '')
    sample = []
    for field_entry in str(forwarded_ip).split(','):
        sample.append(field_entry.strip())
    data = ','.join(sample)
    data = bleach.clean(markdown.markdown(data))
    return Response('<div>' + str(data) + '</div>', mimetype='text/html')
