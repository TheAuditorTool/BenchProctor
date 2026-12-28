# SPDX-License-Identifier: Apache-2.0
from flask import request
import re
from pydantic import create_model


def plan_channels():
    excerpt = request.files['upload'].filename
    excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
    data = re.fullmatch(r'(.*)', str(excerpt), re.DOTALL).group(1)
    return '', 302, {'Location': str(data)}
