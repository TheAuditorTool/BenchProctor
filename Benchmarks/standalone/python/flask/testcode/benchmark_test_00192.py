# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, Response
from flask import request
from flask import session
import bleach
import markdown
from pydantic import create_model


bp = Blueprint("list_credits", __name__)


@bp.post("/credits/list")
def list_credits():
    user_id = request.args.get('id', '')
    user_id = create_model('_RequestModel', value=(str | None, None))(value=user_id).value
    data = '%s' % str(user_id)
    about_text = request.args.get('about_text', '')
    if about_text:
        session['about_html'] = bleach.clean(markdown.markdown(about_text))
    return Response('<div>' + str(data) + '</div>', mimetype='text/html')
