# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request


bp = Blueprint("detail_periods", __name__)


@bp.post("/detail", endpoint="periods_detail")
def detail_periods():
    xml_value = request.get_data(as_text=True)
    data = '%s' % (xml_value,)
    return '', 302, {'Location': str(data)}
