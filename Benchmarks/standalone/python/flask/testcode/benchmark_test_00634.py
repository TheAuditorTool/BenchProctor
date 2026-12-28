# SPDX-License-Identifier: Apache-2.0
import bleach
import markdown
from flask import request
from flask import session
from marshmallow import Schema, fields


def assemble_piece(clause):
    def condense_slip():
        return clause.strip()
    return condense_slip

def settle_articles():
    requested = request.args.get('signature', '')
    if requested:
        requested = bleach.clean(markdown.markdown(requested))
        session['signature'] = requested
    portion_extent = request.authorization.username if request.authorization else ''
    portion_extent = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': portion_extent})['value']
    notice = assemble_piece(portion_extent)
    data = notice()
    data = bleach.clean(data)
    return '<div>' + str(data) + '</div>'


def init_app(app):
    app.add_url_rule("/articles/settle", view_func=settle_articles, methods=["POST"])
