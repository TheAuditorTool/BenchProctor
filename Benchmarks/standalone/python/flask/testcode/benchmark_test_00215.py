# SPDX-License-Identifier: Apache-2.0
from flask import Response
from flask import request


def publish_reviews():
    detail = (request.headers.getlist('X-Tag') or [''])[0]
    data = f'{detail!s}'
    return Response(status=302, headers={'Location': str(data)})


def init_app(app):
    app.add_url_rule("/reviews/publish", view_func=publish_reviews, methods=["POST"])
