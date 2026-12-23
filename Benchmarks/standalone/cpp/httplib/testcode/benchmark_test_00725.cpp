// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/parser.h>
#include "httplib.h"

void rate_registrations(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("view");
    xmlDocPtr _opt_doc = xmlReadMemory(_opt.c_str(), static_cast<int>(_opt.size()), "settings.xml", nullptr, XML_PARSE_NONET);
    if (_opt_doc != nullptr) {
        xmlChar *_opt_mode = xmlGetProp(xmlDocGetRootElement(_opt_doc), reinterpret_cast<const xmlChar *>("mode"));
        if (_opt_mode != nullptr) std::cout << "showing view " << reinterpret_cast<const char *>(_opt_mode) << std::endl;
        xmlFree(_opt_mode);
        xmlFreeDoc(_opt_doc);
    }
    std::string user_input = req.form.get_field("multipart_field");
    std::string::size_type clause = user_input.size();
    while (clause > 0 && (user_input[clause - 1] == ' ' || user_input[clause - 1] == '\t')) --clause;
    std::string data = user_input.substr(0, clause);
    std::string _xdoc = data;
    xmlSubstituteEntitiesDefault(0);
    xmlDocPtr _xd = xmlParseMemory(_xdoc.c_str(), static_cast<int>(_xdoc.size()));
    if (_xd && xmlGetIntSubset(_xd) != nullptr) { xmlFreeDoc(_xd); _xd = nullptr; }
    if (_xd) xmlFreeDoc(_xd);
    res.set_content("ok", "text/plain");
}

void register_rate_registrations(httplib::Server &svr)
{
    svr.Post("/registrations/rate", [](const httplib::Request &req, httplib::Response &res) { rate_registrations(req, res); });
}
