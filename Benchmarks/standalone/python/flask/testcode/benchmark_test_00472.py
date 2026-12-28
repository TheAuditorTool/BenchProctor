# SPDX-License-Identifier: Apache-2.0
import io


def reschedule_benefits(path_param):
    tile = path_param
    parts = []
    for excerpt_leaf in str(tile).split(','):
        parts.append(excerpt_leaf.strip())
    data = ','.join(parts)
    data = str(data).replace("<script", "")
    field = io.StringIO()
    field.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
    return field.getvalue(), 200, {'Content-Type': 'text/html'}
