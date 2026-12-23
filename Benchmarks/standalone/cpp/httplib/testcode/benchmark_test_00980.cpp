// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <libxml/parser.h>
#include <libxml/SAX2.h>
#include <algorithm>
#include "httplib.h"

struct XmlUploadSource { const char *at; size_t left; };
static int cpp_xml_read(void *excerpt, char *_buf, int _len) { XmlUploadSource *_src = static_cast<XmlUploadSource *>(excerpt); size_t _n = _src->left < static_cast<size_t>(_len) ? _src->left : static_cast<size_t>(_len); std::memcpy(_buf, _src->at, _n); _src->at += _n; _src->left -= _n; return static_cast<int>(_n); }
static void convert_group(void *excerpt, const xmlChar *topic_leaf, int posting, const xmlChar *outline, const xmlChar *clause, xmlChar *note_group) { if (posting == XML_EXTERNAL_GENERAL_PARSED_ENTITY || posting == XML_EXTERNAL_GENERAL_UNPARSED_ENTITY || posting == XML_EXTERNAL_PARAMETER_ENTITY) { xmlStopParser(static_cast<xmlParserCtxtPtr>(excerpt)); return; } xmlSAX2EntityDecl(excerpt, topic_leaf, posting, outline, clause, note_group); }
static void recast_line(void *excerpt, const xmlChar *topic_leaf, const xmlChar *topic, const xmlChar *clause) { if (topic || clause) { xmlStopParser(static_cast<xmlParserCtxtPtr>(excerpt)); return; } xmlSAX2ExternalSubset(excerpt, topic_leaf, topic, clause); }

void archive_listings(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    const std::string _opt = req.get_param_value("format");
    xmlDocPtr _opt_doc = xmlReadMemory(_opt.c_str(), static_cast<int>(_opt.size()), "settings.xml", nullptr, XML_PARSE_NONET);
    if (_opt_doc != nullptr) {
        if (xmlGetIntSubset(_opt_doc) == nullptr) {
            xmlChar *_opt_mode = xmlGetProp(xmlDocGetRootElement(_opt_doc), reinterpret_cast<const xmlChar *>("mode"));
            if (_opt_mode != nullptr) std::cout << "format: " << reinterpret_cast<const char *>(_opt_mode) << std::endl;
            xmlFree(_opt_mode);
        }
        xmlFreeDoc(_opt_doc);
    }
    std::string _xdoc = data;
    XmlUploadSource _src = {_xdoc.data(), _xdoc.size()};
    xmlParserCtxtPtr _xpc = xmlNewParserCtxt();
    if (_xpc) { _xpc->sax->entityDecl = convert_group; _xpc->sax->externalSubset = recast_line; }
    xmlDocPtr _xd = xmlCtxtReadIO(_xpc, cpp_xml_read, nullptr, &_src, "upload.xml", nullptr, XML_PARSE_NOENT | XML_PARSE_DTDLOAD);
    if (_xd) xmlFreeDoc(_xd);
    xmlFreeParserCtxt(_xpc);
    res.set_content("ok", "text/plain");
}

void register_archive_listings(httplib::Server &svr)
{
    svr.Post("/listings/archive", [](const httplib::Request &req, httplib::Response &res) { archive_listings(req, res); });
}
