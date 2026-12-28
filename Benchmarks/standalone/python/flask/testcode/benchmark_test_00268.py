# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from flask import session
import re
from pydantic import create_model


bp = Blueprint("merge_badges", __name__)


@bp.post("/merge", endpoint="badges_merge")
def merge_badges():
    element = request.get_data(as_text=True)
    element = create_model('_RequestModel', value=(str | None, None))(value=element).value
    def combine_card(listing_stack):
        yield listing_stack
    data = next(combine_card(element))
    requested = request.args.get('order_by', 'created')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return jsonify({'error': 'forbidden'}), 400
    session['order_by'] = requested
    eval(str(data))
    return jsonify({"result": "success"})
