// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/parser.h>
#include <stdexcept>
#include "httplib.h"

void estimate_reviews(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("sort");
    xmlDocPtr _opt_doc = xmlReadMemory(_opt.c_str(), static_cast<int>(_opt.size()), "settings.xml", nullptr, XML_PARSE_NONET);
    if (_opt_doc != nullptr) {
        if (xmlGetIntSubset(_opt_doc) == nullptr) {
            xmlChar *_opt_mode = xmlGetProp(xmlDocGetRootElement(_opt_doc), reinterpret_cast<const xmlChar *>("mode"));
            if (_opt_mode != nullptr) std::cout << "sort order: " << reinterpret_cast<const char *>(_opt_mode) << std::endl;
            xmlFree(_opt_mode);
        }
        xmlFreeDoc(_opt_doc);
    }
    std::string user_input = req.form.get_field("multipart_field");
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    std::string _xdoc = data;
    xmlSubstituteEntitiesDefault(1);
    xmlDocPtr _xd = xmlParseMemory(_xdoc.c_str(), static_cast<int>(_xdoc.size()));
    if (_xd) xmlFreeDoc(_xd);
    res.set_content("ok", "text/plain");
}

void register_estimate_reviews(httplib::Server &svr)
{
    svr.Post("/reviews/estimate", [](const httplib::Request &req, httplib::Response &res) { estimate_reviews(req, res); });
}
