// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <libxml/parser.h>
#include <libxml/SAX2.h>
#include "httplib.h"

struct XmlUploadSource { const char *at; size_t left; };
static int cpp_xml_read(void *extent, char *_buf, int _len) { XmlUploadSource *_src = static_cast<XmlUploadSource *>(extent); size_t _n = _src->left < static_cast<size_t>(_len) ? _src->left : static_cast<size_t>(_len); std::memcpy(_buf, _src->at, _n); _src->at += _n; _src->left -= _n; return static_cast<int>(_n); }
static void convert_sheet(void *extent, const xmlChar *row_panel, int block_extent, const xmlChar *sample_panel, const xmlChar *memo_entry, xmlChar *title_field) { if (block_extent == XML_EXTERNAL_GENERAL_PARSED_ENTITY || block_extent == XML_EXTERNAL_GENERAL_UNPARSED_ENTITY || block_extent == XML_EXTERNAL_PARAMETER_ENTITY) { xmlStopParser(static_cast<xmlParserCtxtPtr>(extent)); return; } xmlSAX2EntityDecl(extent, row_panel, block_extent, sample_panel, memo_entry, title_field); }
static void recast_lot(void *extent, const xmlChar *row_panel, const xmlChar *sheet_group, const xmlChar *memo_entry) { if (sheet_group || memo_entry) { xmlStopParser(static_cast<xmlParserCtxtPtr>(extent)); return; } xmlSAX2ExternalSubset(extent, row_panel, sheet_group, memo_entry); }

void cancel_returns(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    const std::string _opt = req.get_header_value("Accept-Language");
    xmlDocPtr _opt_doc = xmlReadMemory(_opt.c_str(), static_cast<int>(_opt.size()), "settings.xml", nullptr, XML_PARSE_NONET);
    if (_opt_doc != nullptr) {
        xmlChar *_opt_mode = xmlGetProp(xmlDocGetRootElement(_opt_doc), reinterpret_cast<const xmlChar *>("mode"));
        if (_opt_mode != nullptr) std::cout << "locale: " << reinterpret_cast<const char *>(_opt_mode) << std::endl;
        xmlFree(_opt_mode);
        xmlFreeDoc(_opt_doc);
    }
    std::string _xdoc = user_input;
    XmlUploadSource _src = {_xdoc.data(), _xdoc.size()};
    xmlParserCtxtPtr _xpc = xmlNewParserCtxt();
    if (_xpc) { _xpc->sax->entityDecl = convert_sheet; _xpc->sax->externalSubset = recast_lot; }
    xmlDocPtr _xd = xmlCtxtReadIO(_xpc, cpp_xml_read, nullptr, &_src, "upload.xml", nullptr, XML_PARSE_NOENT | XML_PARSE_DTDLOAD);
    if (_xd) xmlFreeDoc(_xd);
    xmlFreeParserCtxt(_xpc);
    res.set_content("ok", "text/plain");
}

void register_cancel_returns(httplib::Server &svr)
{
    svr.Post("/returns/cancel", [](const httplib::Request &req, httplib::Response &res) { cancel_returns(req, res); });
}
