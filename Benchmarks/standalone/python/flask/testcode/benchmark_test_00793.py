# SPDX-License-Identifier: Apache-2.0
from flask import Response
import bleach
from flask import request
from flask import render_template_string
from flask import session


def publish_addresses():
    requested = request.args.get('signature', '')
    if requested:
        requested = render_template_string('<p>{{ value }}</p>', value=requested)
        session['signature'] = requested
    block = (request.form.getlist('tags') or [''])[0]
    data = '{}'.format(block)
    data = bleach.clean(data)
    return Response('<div>' + str(data) + '</div>', mimetype='text/html')
