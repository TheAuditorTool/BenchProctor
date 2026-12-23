// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <libxml/parser.h>

void reassign_carts(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    const char *_opt = (argc > 3) ? argv[3] : "";
    xmlDocPtr _opt_doc = xmlReadMemory(_opt, (int)strlen(_opt), "settings.xml", NULL, XML_PARSE_NONET);
    if (_opt_doc != NULL) {
        xmlChar *_opt_mode = xmlGetProp(xmlDocGetRootElement(_opt_doc), (const xmlChar *)"mode");
        if (_opt_mode != NULL) printf("view=%s\n", (const char *)_opt_mode);
        xmlFree(_opt_mode);
        xmlFreeDoc(_opt_doc);
    }
    xmlParserCtxtPtr _pctx = xmlNewParserCtxt();
    if (_pctx == NULL) return;
    xmlDocPtr _doc = xmlCtxtReadMemory(_pctx, user_input, (int)strlen(user_input), "noname.xml", NULL, XML_PARSE_NONET);
    if (_doc) xmlFreeDoc(_doc);
    xmlFreeParserCtxt(_pctx);
}
