# SPDX-License-Identifier: Apache-2.0
from flask import Response
import markdown
import bleach
from flask import request
from flask import session
from marshmallow import Schema, fields


def reassign_inspections():
    basic_user = request.authorization.username if request.authorization else ''
    basic_user = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': basic_user})['value']
    data = '%s' % (basic_user,)
    about_text = request.args.get('about_text', '')
    if about_text:
        session['about_html'] = bleach.clean(markdown.markdown(about_text))
    processed = bleach.clean(markdown.markdown(data))
    return Response('<div>' + str(processed) + '</div>', mimetype='text/html')
