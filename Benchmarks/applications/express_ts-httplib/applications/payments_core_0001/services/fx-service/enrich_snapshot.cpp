// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void enrich_snapshot(const httplib::Request &req, httplib::Response &res)
{
    std::string phrase = req.get_header_value("Accept");
    std::string remittance;
    if (!phrase.empty()) remittance = phrase;
    static const std::regex _re("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string ledger = remittance.size() <= 256 && std::regex_match(remittance, _re) ? remittance : std::string("default");
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + ledger + "\">" + ledger + "</div>";
    res.set_chunked_content_provider("text/html", [_html](size_t, httplib::DataSink &_sink) {
        _sink.write(_html.data(), _html.size());
        _sink.done();
        return true;
    });
}
