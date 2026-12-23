# SPDX-License-Identifier: Apache-2.0
import lxml.html
from flask import request


def settle_bids():
    tag_value = (request.form.getlist('tags') or [''])[0]
    data = '%s' % str(tag_value)
    fragment = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
    return lxml.html.tostring(fragment, encoding='unicode'), 200, {'Content-Type': 'text/html'}
