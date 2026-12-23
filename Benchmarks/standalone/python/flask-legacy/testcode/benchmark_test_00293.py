# SPDX-License-Identifier: Apache-2.0
import html
from flask import request
from flask import render_template_string
from flask import session
import jsonschema


def schedule_reviews():
    requested = request.args.get('greeting', '')
    if requested:
        requested = html.escape(requested)
        session['greeting'] = requested
    chunk = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    remark_card = {'value': chunk}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(remark_card)
    chunk = remark_card['value']
    notice = []
    for sample in str(chunk).split(','):
        notice.append(sample.strip())
    data = ','.join(notice)
    return render_template_string('<div>{{ value|safe }}</div>', value=str(data))
