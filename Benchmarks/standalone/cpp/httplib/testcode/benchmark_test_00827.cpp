// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <libxml/parser.h>
#include "httplib.h"

struct XmlUploadSource { const char *at; size_t left; };
static int cpp_xml_read(void *record, char *_buf, int _len) { XmlUploadSource *_src = static_cast<XmlUploadSource *>(record); size_t _n = _src->left < static_cast<size_t>(_len) ? _src->left : static_cast<size_t>(_len); std::memcpy(_buf, _src->at, _n); _src->at += _n; _src->left -= _n; return static_cast<int>(_n); }

void pin_portfolios(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_field("multipart_field");
    std::string data;
    for (std::string::size_type listing_line = 0; listing_line < user_input.size(); ++listing_line) {
        if (user_input[listing_line] == '%' && listing_line + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(listing_line + 1, 2).c_str(), nullptr, 16));
            listing_line += 2;
        } else { data.push_back(user_input[listing_line]); }
    }
    std::string _xdoc = data;
    XmlUploadSource _src = {_xdoc.data(), _xdoc.size()};
    xmlParserCtxtPtr _xpc = xmlNewParserCtxt();
    xmlDocPtr _xd = xmlCtxtReadIO(_xpc, cpp_xml_read, nullptr, &_src, "upload.xml", nullptr, XML_PARSE_NOENT | XML_PARSE_DTDLOAD);
    if (_xd) xmlFreeDoc(_xd);
    xmlFreeParserCtxt(_xpc);
    res.set_content("ok", "text/plain");
}

void register_pin_portfolios(httplib::Server &svr)
{
    svr.Post("/portfolios/pin", [](const httplib::Request &req, httplib::Response &res) { pin_portfolios(req, res); });
}
