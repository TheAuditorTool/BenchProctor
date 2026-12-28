# SPDX-License-Identifier: Apache-2.0
from flask import Response
from flask import request
from flask import render_template_string
from flask import session


def notify_discounts():
    requested = request.args.get('signature', '')
    if requested:
        requested = render_template_string('<p>{{ value }}</p>', value=requested)
        session['signature'] = requested
    clause = (request.form.getlist('tags') or [''])[0]
    data = '{}'.format(clause)
    return Response('<div>' + str(data) + '</div>', mimetype='text/html')
