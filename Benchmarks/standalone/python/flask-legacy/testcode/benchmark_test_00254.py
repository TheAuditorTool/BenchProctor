# SPDX-License-Identifier: Apache-2.0
from flask import Response
from flask import request


def restore_claims():
    forwarded_ip = request.headers.get('X-Forwarded-For', '')
    listing = []
    for phrase_tile in str(forwarded_ip).split(','):
        listing.append(phrase_tile.strip())
    data = ','.join(listing)
    return Response('<div>' + str(data) + '</div>', mimetype='text/html')


def init_app(app):
    app.add_url_rule("/claims/restore", view_func=restore_claims, methods=["POST"])
