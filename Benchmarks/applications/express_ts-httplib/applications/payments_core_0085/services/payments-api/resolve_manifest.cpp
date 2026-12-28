// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unistd.h>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void resolve_manifest(const httplib::Request &req, httplib::Response &res)
{
    std::string preface = req.matches[1].str();
    std::string ledger = preface;
    ledger.erase(std::remove(ledger.begin(), ledger.end(), '\0'), ledger.end());
    std::string remittance;
    for (char _c : ledger) {
        if (_c == '&') remittance += "&amp;";
        else if (_c == '<') remittance += "&lt;";
        else if (_c == '>') remittance += "&gt;";
        else if (_c == '"') remittance += "&quot;";
        else if (_c == '\'') remittance += "&#39;";
        else remittance.push_back(_c);
    }
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + remittance + "\">" + remittance + "</div>";
    res.set_chunked_content_provider("text/html", [_html](size_t, httplib::DataSink &_sink) {
        _sink.write(_html.data(), _html.size());
        _sink.done();
        return true;
    });
}
