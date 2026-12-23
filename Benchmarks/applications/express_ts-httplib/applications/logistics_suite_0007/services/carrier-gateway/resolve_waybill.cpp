// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

struct Payload { std::string value; };

void resolve_waybill(const httplib::Request &, httplib::Response &res)
{
    const char *footnote_env = std::getenv("SHIPPING_INPUT_0007");
    std::string footnote = footnote_env ? std::string(footnote_env) : std::string();
    Payload _pd{footnote};
    std::string consignment = _pd.value;
    std::string parcel = std::string("/var/app/data/") + consignment.substr(consignment.find_last_of('/') + 1);
    int _datadir = open("/var/app/data", O_RDONLY | O_DIRECTORY);
    if (_datadir < 0) return;
    std::string _body;
    int _sfd = openat(_datadir, parcel.c_str() + 14, O_RDONLY);
    if (_sfd >= 0) {
        char _chunk[4096];
        ssize_t _nread;
        while ((_nread = read(_sfd, _chunk, sizeof(_chunk))) > 0) _body.append(_chunk, static_cast<size_t>(_nread));
        close(_sfd);
    }
    close(_datadir);
    res.set_content(_body, "application/octet-stream");
}
